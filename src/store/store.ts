// The only door to lang.db (BACKEND_STRUCTURE › API). Reads and writes for the tables, the
// derived numbers (days, streak, emergency unlocks) and every rule, checked here before anything
// is saved. Screens never write SQL. Open it on the phone with open.ts; tests pass testing/nodeDb.
import type { BlockEndReason, SessionLength } from '@/native/blocking.types';
import type { KeyChangeError, KeyKind, PairedKey } from '@/native/keys.types';

import type { Bind, Db } from './db';
import { codeInputProblem, createParentCode, type CodeInputError, type Vault } from './parent-code';
import { spendCodeProof, type CodeProof } from './proofs';
import {
  cleanName,
  emergencyState,
  FIRST_GOAL_MIN,
  focusMs,
  goalForDay,
  refusal,
  REFILL_DAYS,
  scheduleProblem,
  streaks,
  type Action,
  type GoalChange,
  type Mode,
  type NamedSchedule,
  type Proof,
  type Refusal,
  type ScheduleInput,
  type ScheduleProblem,
  type Situation,
  type Span,
} from './rules';
import { migrate, schemaVersion } from './schema';
import { addDays, dayStart } from './time';

/** A parent's (or, in Tôi, the owner's) say-so: a scanned key's hash, or a right Mã bố mẹ. */
export type Auth = { key: string } | { code: CodeProof };

export type Refused = { ok: false; error: Refusal };
export type Invalid = { ok: false; error: 'invalid'; problem: ScheduleProblem };
export type Done<T extends object = object> = { ok: true } & T;

export interface Settings {
  mode: Mode;
  setupDoneAt: number | null;
  streakBrokenAt: number | null;
}

export interface Schedule extends NamedSchedule {
  skipUntil: number | null;
}

export interface Block extends Span {
  id: number;
  kind: 'session' | 'schedule';
  scheduleId: number | null;
}

export interface DaySummary {
  day: number;
  focusMin: number;
  goalMin: number;
  met: boolean;
}

type BlockRow = {
  id: number;
  kind: 'session' | 'schedule';
  schedule_id: number | null;
  started_at: number;
  planned_end_at: number | null;
  ended_at: number | null;
  ended_by: BlockEndReason | null;
};

type ScheduleRowDb = {
  id: number;
  name: string;
  days: number;
  start_min: number;
  end_min: number;
  enabled: number;
  skip_until: number | null;
};

const toBlock = (r: BlockRow): Block => ({
  id: r.id,
  kind: r.kind,
  scheduleId: r.schedule_id,
  startedAt: r.started_at,
  plannedEndAt: r.planned_end_at,
  endedAt: r.ended_at,
  endedBy: r.ended_by,
});

const toSchedule = (r: ScheduleRowDb): Schedule => ({
  id: r.id,
  name: r.name,
  days: r.days,
  startMin: r.start_min,
  endMin: r.end_min,
  enabled: r.enabled === 1,
  skipUntil: r.skip_until,
});

const refused = (error: Refusal): Refused => ({ ok: false, error });
const keyRefused = (error: KeyChangeError) => ({ ok: false, error }) as const;
const SESSION_LENGTHS: readonly SessionLength[] = [null, 30, 60, 120];

/** At most 2 keys (BACKEND_STRUCTURE › Validation), named in this order. */
export const MAX_KEYS = 2;
const KEY_NAMES = ['Giọt nước', 'Giọt nước 2'] as const;

export type Store = Awaited<ReturnType<typeof createStore>>;

/** `vault` is the Keychain (keychain.ts on the phone) that keeps the Mã bố mẹ. */
export async function createStore(db: Db, vault: Vault, now: () => number = Date.now) {
  const code = createParentCode(vault);
  await db.execAsync('PRAGMA foreign_keys = ON');
  // Keychain items outlive deleting the app on iOS, so a new lang.db clears them first. If that
  // fails, lang.db stays unmade and the next open tries again.
  if ((await schemaVersion(db)) === 0) await code.clear();
  await migrate(db);

  const all = <T>(sql: string, params: Bind[] = []) => db.getAllAsync<T>(sql, params);
  const first = <T>(sql: string, params: Bind[] = []) => db.getFirstAsync<T>(sql, params);
  const run = (sql: string, params: Bind[] = []) => db.runAsync(sql, params);

  // ── Reading ────────────────────────────────────────────────────────────

  async function settings(): Promise<Settings> {
    const r = await first<{ mode: Mode; setup_done_at: number | null; streak_broken_at: number | null }>(
      'SELECT mode, setup_done_at, streak_broken_at FROM settings WHERE id = 1',
    );
    return { mode: r!.mode, setupDoneAt: r!.setup_done_at, streakBrokenAt: r!.streak_broken_at };
  }

  /** Timed sessions and schedule runs whose time is up end "by time" (the extension already lifted the block). */
  async function finishDue(): Promise<void> {
    await run(
      `UPDATE blocks SET ended_at = planned_end_at, ended_by = 'time'
       WHERE ended_at IS NULL AND planned_end_at IS NOT NULL AND planned_end_at <= ?`,
      [now()],
    );
  }

  async function activeBlocks(): Promise<Block[]> {
    await finishDue();
    return (await all<BlockRow>('SELECT * FROM blocks WHERE ended_at IS NULL ORDER BY started_at')).map(toBlock);
  }

  async function blocksBetween(from: number, to: number): Promise<Block[]> {
    return (
      await all<BlockRow>('SELECT * FROM blocks WHERE started_at < ? AND (ended_at IS NULL OR ended_at > ?)', [to, from])
    ).map(toBlock);
  }

  async function goalChanges(): Promise<GoalChange[]> {
    return all<GoalChange>('SELECT changed_at AS changedAt, goal_min AS goalMin FROM goal_changes ORDER BY changed_at, id');
  }

  async function schedules(): Promise<Schedule[]> {
    return (await all<ScheduleRowDb>('SELECT * FROM schedules ORDER BY start_min, id')).map(toSchedule);
  }

  async function emergency(): Promise<{ left: number; refillAt: number | null }> {
    const t = now();
    const rows = await all<{ used_at: number }>('SELECT used_at FROM emergency_uses WHERE used_at >= ?', [
      addDays(t, -REFILL_DAYS),
    ]);
    return emergencyState(
      rows.map((r) => r.used_at),
      t,
    );
  }

  function summarize(day: number, blocks: readonly Block[], goals: readonly GoalChange[], t: number): DaySummary {
    const ms = focusMs(blocks, day, addDays(day, 1), t);
    const goalMin = goalForDay(goals, day);
    return { day, focusMin: Math.floor(ms / 60_000), goalMin, met: ms >= goalMin * 60_000 };
  }

  /** The last `n` days, ending today (Tiến bộ: Tuần is 7, Tháng is 30). */
  async function days(n: number): Promise<DaySummary[]> {
    await finishDue();
    const t = now();
    const from = addDays(t, -(n - 1));
    const [blocks, goals] = await Promise.all([blocksBetween(from, addDays(t, 1)), goalChanges()]);
    return Array.from({ length: n }, (_, i) => summarize(addDays(from, i), blocks, goals, t));
  }

  async function streak(): Promise<{ current: number; best: number }> {
    const s = await settings();
    if (s.setupDoneAt === null) return { current: 0, best: 0 };
    await finishDue();
    const t = now();
    const first = dayStart(s.setupDoneAt);
    const today = dayStart(t);
    const [blocks, goals] = await Promise.all([blocksBetween(first, addDays(t, 1)), goalChanges()]);
    const list = [];
    for (let d = first; d <= today; d = addDays(d, 1)) list.push({ day: d, met: summarize(d, blocks, goals, t).met });
    const breaks = new Set(
      blocks.filter((b) => b.endedBy === 'screen_time_off' && b.endedAt !== null).map((b) => dayStart(b.endedAt!)),
    );
    if (s.streakBrokenAt !== null) breaks.add(dayStart(s.streakBrokenAt));
    return streaks(list, breaks);
  }

  async function keys(): Promise<PairedKey[]> {
    const rows = await all<{ id: number; hash: string; kind: KeyKind; name: string; paired_at: number }>(
      'SELECT id, hash, kind, name, paired_at FROM keys ORDER BY paired_at, id',
    );
    return rows.map((r) => ({ id: r.id, hash: r.hash, kind: r.kind, name: r.name, pairedAt: r.paired_at }));
  }

  // ── Permission ─────────────────────────────────────────────────────────

  /** Checks a key against the paired keys, and spends a code proof. Anything else is no proof. */
  async function verify(auth?: Auth): Promise<Proof> {
    if (!auth) return 'none';
    if ('key' in auth) {
      const hit = await first<{ ok: number }>('SELECT 1 AS ok FROM keys WHERE hash = ?', [String(auth.key)]);
      if (!hit) return 'none';
      await code.reset(); // any parent's key switches the Mã bố mẹ back on (APP_FLOW › Mã bố mẹ)
      return 'key';
    }
    return spendCodeProof(auth.code) ? 'code' : 'none';
  }

  async function situation(): Promise<Situation> {
    const [s, active, em] = await Promise.all([settings(), activeBlocks(), emergency()]);
    return { mode: s.mode, blocking: active.length > 0, emergencyLeft: em.left };
  }

  /** For changes kept outside lang.db: the block list (Apple's picker), keys (step 4), the Mã bố mẹ (step 5). */
  async function permit(action: Extract<Action, 'edit-lists' | 'change-parent-code'>, auth?: Auth): Promise<Done | Refused> {
    const no = refusal(action, await situation(), await verify(auth));
    return no ? refused(no) : { ok: true };
  }

  // ── Writing ────────────────────────────────────────────────────────────

  /** Setup's last step: the mode, and the first goal of 2 hours. Once only. */
  async function finishSetup(mode: Mode): Promise<void> {
    if ((await settings()).setupDoneAt !== null) return;
    const t = now();
    await db.withTransactionAsync(async () => {
      await run('UPDATE settings SET mode = ?, setup_done_at = ? WHERE id = 1', [mode, t]);
      await run('INSERT INTO goal_changes (changed_at, goal_min) VALUES (?, ?)', [t, FIRST_GOAL_MIN]);
    });
    if (mode === 'toi') await code.clear(); // a code from going back from Setup 5
  }

  async function setMode(mode: Mode, auth?: Auth): Promise<Done | Refused> {
    const no = refusal('change-goal-or-mode', await situation(), await verify(auth));
    if (no) return refused(no);
    await run('UPDATE settings SET mode = ? WHERE id = 1', [mode]);
    if (mode === 'toi') await code.clear(); // Tôi has no Mã bố mẹ; back in Con a new one is made
    return { ok: true };
  }

  /**
   * Setup 5, or Cài đặt in Nhà. Before setup is finished it can be made again freely; after that
   * it needs Nhà, and changing an existing code needs a parent's key or the code.
   */
  async function setCode(digits: string, repeat: string, auth?: Auth): Promise<Done | Refused | { ok: false; error: CodeInputError }> {
    const bad = codeInputProblem(digits, repeat);
    if (bad) return { ok: false, error: bad };
    const s = await settings();
    if (s.setupDoneAt !== null) {
      if (s.mode === 'toi') return refused('nha-only');
      if ((await code.status()) !== 'not-set') {
        const allowed = await permit('change-parent-code', auth);
        if (!allowed.ok) return allowed;
      }
    }
    await code.save(digits);
    return { ok: true };
  }

  /** The daily goal, 1–8 whole hours, from now on; past days keep theirs. */
  async function setGoal(hours: number, auth?: Auth): Promise<Done | Refused> {
    if (!Number.isInteger(hours) || hours < 1 || hours > 8) throw new RangeError(`Goal must be 1–8 hours: ${hours}`);
    const no = refusal('change-goal-or-mode', await situation(), await verify(auth));
    if (no) return refused(no);
    await run('INSERT INTO goal_changes (changed_at, goal_min) VALUES (?, ?)', [now(), hours * 60]);
    return { ok: true };
  }

  /** For the editor as you type: the first problem, or null (then Lưu is enabled). `id` when editing. */
  async function checkSchedule(input: ScheduleInput, id?: number): Promise<ScheduleProblem | null> {
    const others = (await schedules()).filter((s) => s.id !== id);
    return scheduleProblem(input, others, id === undefined);
  }

  async function saveSchedule(
    input: ScheduleInput,
    opts: { id?: number; auth?: Auth } = {},
  ): Promise<Done<{ id: number }> | Refused | Invalid> {
    const no = refusal('edit-lists', await situation(), await verify(opts.auth));
    if (no) return refused(no);
    const problem = await checkSchedule(input, opts.id);
    if (problem) return { ok: false, error: 'invalid', problem };
    const values: Bind[] = [cleanName(input.name), input.days, input.startMin, input.endMin, input.enabled ? 1 : 0];
    if (opts.id === undefined) {
      const r = await run('INSERT INTO schedules (name, days, start_min, end_min, enabled) VALUES (?, ?, ?, ?, ?)', values);
      return { ok: true, id: r.lastInsertRowId };
    }
    const r = await run('UPDATE schedules SET name = ?, days = ?, start_min = ?, end_min = ?, enabled = ? WHERE id = ?', [
      ...values,
      opts.id,
    ]);
    if (r.changes !== 1) throw new Error(`No schedule ${opts.id}`);
    return { ok: true, id: opts.id };
  }

  async function deleteSchedule(id: number, auth?: Auth): Promise<Done | Refused> {
    const no = refusal('edit-lists', await situation(), await verify(auth));
    if (no) return refused(no);
    await run('DELETE FROM schedules WHERE id = ?', [id]);
    return { ok: true };
  }

  /**
   * Pairs a key that keys.ts has checked against Lắng's list. The first key (Setup 3) needs no
   * say-so, since there is nothing to prove it with; after that, the rules for editing keys apply.
   */
  async function pairKey(
    key: { hash: string; kind: KeyKind },
    auth?: Auth,
  ): Promise<Done<{ id: number; name: string }> | { ok: false; error: KeyChangeError }> {
    const paired = await keys();
    const s = await situation();
    if (paired.length === 0) {
      if (s.blocking) return keyRefused('blocked');
    } else {
      const no = refusal('edit-lists', s, await verify(auth));
      if (no === 'blocked' || no === 'needs-parent') return keyRefused(no);
    }
    if (paired.some((k) => k.hash === key.hash)) return keyRefused('already-paired');
    if (paired.length >= MAX_KEYS) return keyRefused('max-keys');
    const name = paired.some((k) => k.name === KEY_NAMES[0]) ? KEY_NAMES[1] : KEY_NAMES[0];
    const r = await run('INSERT INTO keys (hash, kind, name, paired_at) VALUES (?, ?, ?, ?)', [key.hash, key.kind, name, now()]);
    return { ok: true, id: r.lastInsertRowId, name };
  }

  /** Removes a key when nothing is blocked, but never the last one (APP_FLOW rule 4). */
  async function removeKey(id: number, auth?: Auth): Promise<Done | { ok: false; error: KeyChangeError }> {
    const no = refusal('edit-lists', await situation(), await verify(auth));
    if (no === 'blocked' || no === 'needs-parent') return keyRefused(no);
    const paired = await keys();
    if (!paired.some((k) => k.id === id)) throw new Error(`No key ${id}`);
    if (paired.length === 1) return keyRefused('last-key');
    await run('DELETE FROM keys WHERE id = ?', [id]);
    return { ok: true };
  }

  async function startSession(minutes: SessionLength): Promise<Done<{ id: number }> | Refused> {
    if (!SESSION_LENGTHS.includes(minutes)) throw new RangeError(`Not a session length: ${minutes}`);
    const no = refusal('start-session', { ...(await situation()), sessionMinutes: minutes }, 'none');
    if (no) return refused(no);
    const t = now();
    const r = await run(`INSERT INTO blocks (kind, started_at, planned_end_at) VALUES ('session', ?, ?)`, [
      t,
      minutes === null ? null : t + minutes * 60_000,
    ]);
    return { ok: true, id: r.lastInsertRowId };
  }

  /** A schedule's run, written by the app from the schedules and the extension's log (BACKEND_STRUCTURE). */
  async function recordScheduleRun(scheduleId: number, startedAt: number, plannedEndAt: number): Promise<number> {
    const r = await run(`INSERT INTO blocks (kind, schedule_id, started_at, planned_end_at) VALUES ('schedule', ?, ?, ?)`, [
      scheduleId,
      startedAt,
      plannedEndAt,
    ]);
    return r.lastInsertRowId;
  }

  /** Ends every running block. A schedule's run ended early is skipped until its end: today's run only. */
  async function endAll(by: BlockEndReason, t: number): Promise<Block[]> {
    const active = await activeBlocks();
    for (const b of active) {
      await run('UPDATE blocks SET ended_at = ?, ended_by = ? WHERE id = ?', [t, by, b.id]);
      if (b.kind === 'schedule' && b.scheduleId !== null && b.plannedEndAt !== null) {
        await run('UPDATE schedules SET skip_until = ? WHERE id = ?', [b.plannedEndAt, b.scheduleId]);
      }
    }
    return active;
  }

  /** A paired key (Tôi), or a parent's key or code (Nhà), ends the block now. */
  async function endEarly(auth: Auth): Promise<Done | Refused> {
    const proof = await verify(auth);
    const no = refusal('end-early', await situation(), proof);
    if (no) return refused(no);
    const t = now();
    await db.withTransactionAsync(async () => {
      await endAll(proof as 'key' | 'code', t);
    });
    return { ok: true };
  }

  /** The 5-minute countdown reached 0:00 (Tôi only): everything opens and one unlock is used. */
  async function emergencyUnlock(): Promise<Done | Refused> {
    const no = refusal('emergency', await situation(), 'none');
    if (no) return refused(no);
    const t = now();
    await db.withTransactionAsync(async () => {
      const ended = await endAll('emergency', t);
      await run('INSERT INTO emergency_uses (used_at, block_id) VALUES (?, ?)', [t, ended[0]?.id ?? null]);
    });
    return { ok: true };
  }

  /**
   * Screen Time access was switched off. If a block was on, it ends, the Lòng bền streak ends,
   * and it counts as one emergency unlock when one is left (APP_FLOW › Decision points).
   */
  async function screenTimeOff(): Promise<{ ended: number }> {
    const active = await activeBlocks();
    if (active.length === 0) return { ended: 0 };
    const { left } = await emergency();
    const t = now();
    await db.withTransactionAsync(async () => {
      await endAll('screen_time_off', t);
      await run('UPDATE settings SET streak_broken_at = ? WHERE id = 1', [t]);
      if (left >= 1) await run('INSERT INTO emergency_uses (used_at, block_id) VALUES (?, ?)', [t, active[0]!.id]);
    });
    return { ended: active.length };
  }

  return {
    // reading
    settings,
    keys,
    schedules,
    activeBlocks,
    emergency,
    days,
    today: async () => (await days(1))[0]!,
    week: () => days(7),
    month: () => days(30),
    streak,
    checkSchedule,
    codeStatus: code.status,
    checkCode: code.check, // a right code returns a proof for one change: pass it as { code: proof }
    // writing, each checked against the rules first
    permit,
    finishSetup,
    setMode,
    setGoal,
    setCode,
    saveSchedule,
    deleteSchedule,
    pairKey,
    removeKey,
    startSession,
    recordScheduleRun,
    endEarly,
    emergencyUnlock,
    screenTimeOff,
  };
}
