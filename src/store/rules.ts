// The rules of BACKEND_STRUCTURE (Derived, Validation, Auth and permissions) and APP_FLOW
// rules 1–5, as plain functions: no database and no clock. store.ts feeds them rows and the time.
import type { BlockEndReason, SessionLength } from '@/native/blocking.types';

import { schedulesOverlap, type ScheduleTimes } from './overlap';
import { addDays, dayStart } from './time';

export type Mode = 'toi' | 'nha';

// ── Focus time ───────────────────────────────────────────────────────────

export interface Span {
  startedAt: number;
  plannedEndAt: number | null;
  endedAt: number | null;
  endedBy: BlockEndReason | null;
}

/** Where a block stops counting: its end, or else its planned end or now, whichever comes first. */
export function spanEnd(b: Span, now: number): number {
  if (b.endedAt !== null) return b.endedAt;
  return b.plannedEndAt === null ? now : Math.min(b.plannedEndAt, now);
}

/**
 * Focus time in [from, to), in ms: the union of the blocks clipped to that window, so a session
 * during a schedule counts once and a block past midnight splits between the two days. A block
 * ended by switching off Screen Time counts nothing.
 */
export function focusMs(blocks: readonly Span[], from: number, to: number, now: number): number {
  const parts = blocks
    .filter((b) => b.endedBy !== 'screen_time_off')
    .map((b) => [Math.max(b.startedAt, from), Math.min(spanEnd(b, now), to)] as const)
    .filter(([start, end]) => end > start)
    .sort((x, y) => x[0] - y[0]);
  let total = 0;
  let reached = -Infinity;
  for (const [start, end] of parts) {
    if (end <= reached) continue;
    total += end - Math.max(start, reached);
    reached = end;
  }
  return total;
}

// ── Goal and streak ──────────────────────────────────────────────────────

export const FIRST_GOAL_MIN = 120;

export interface GoalChange {
  changedAt: number;
  goalMin: number;
}

/**
 * The goal in force at the end of the day that starts at `day` (changes sorted oldest first).
 * Changing the goal today leaves every past day judged as it was.
 */
export function goalForDay(changes: readonly GoalChange[], day: number): number {
  const end = addDays(day, 1);
  let goal = changes[0]?.goalMin ?? FIRST_GOAL_MIN;
  for (const c of changes) if (c.changedAt < end) goal = c.goalMin;
  return goal;
}

export interface DayMet {
  day: number;
  met: boolean;
}

/**
 * Lòng bền and the best streak. `days` runs from setup to today in order. On a break day
 * (Screen Time switched off during a block) the run ends: the next one starts the day after.
 * A break day that met the goal still counts towards the best, so the best never goes down.
 * An emergency unlock is not a break (rule 1). Today joins once it meets the goal; until then
 * the streak is the run up to yesterday.
 */
export function streaks(days: readonly DayMet[], breakDays: ReadonlySet<number>): { current: number; best: number } {
  let run = 0;
  let best = 0;
  let toYesterday = 0;
  days.forEach((d, i) => {
    if (i === days.length - 1) toYesterday = run;
    const reached = d.met ? run + 1 : 0;
    best = Math.max(best, reached);
    run = breakDays.has(d.day) ? 0 : reached;
  });
  const today = days[days.length - 1];
  if (!today) return { current: 0, best: 0 };
  return { current: today.met || breakDays.has(today.day) ? run : toYesterday, best };
}

// ── Emergency unlocks ────────────────────────────────────────────────────

export const EMERGENCY_UNLOCKS = 3;
export const REFILL_DAYS = 28;

/**
 * Unlocks left: 3 minus the uses still out. A use on day D comes back at the start of day
 * D + 28 (a use on day 1 is back on day 29). `refillAt` is when the next one comes back.
 */
export function emergencyState(usedAt: readonly number[], now: number): { left: number; refillAt: number | null } {
  const backAt = usedAt
    .map((u) => addDays(dayStart(u), REFILL_DAYS))
    .filter((t) => t > now)
    .sort((a, b) => a - b);
  return { left: Math.max(0, EMERGENCY_UNLOCKS - backAt.length), refillAt: backAt[0] ?? null };
}

// ── Schedules ────────────────────────────────────────────────────────────

export const MAX_SCHEDULES = 3;
export const MIN_SCHEDULE_MIN = 15; // Apple's shortest DeviceActivity interval

export interface ScheduleInput extends ScheduleTimes {
  name: string;
  enabled: boolean;
}

export interface NamedSchedule extends ScheduleInput {
  id: number;
}

export type ScheduleProblem =
  | { problem: 'name' }
  | { problem: 'days' }
  | { problem: 'same-time' }
  | { problem: 'too-short' }
  | { problem: 'too-many' }
  | { problem: 'overlap'; with: string };

/** The name as saved: trimmed, in composed Unicode so "ắ" is one character. */
export function cleanName(name: string): string {
  return name.normalize('NFC').trim();
}

/** Minutes a run lasts, overnight included. */
export function scheduleLength(s: ScheduleTimes): number {
  return (s.endMin - s.startMin + 1440) % 1440;
}

/** The first thing wrong with a schedule, or null when Lưu can be enabled (BACKEND_STRUCTURE › Validation). */
export function scheduleProblem(
  input: ScheduleInput,
  others: readonly NamedSchedule[],
  isNew: boolean,
): ScheduleProblem | null {
  for (const m of [input.startMin, input.endMin]) {
    if (!Number.isInteger(m) || m < 0 || m > 1439) throw new RangeError(`Not a time of day: ${m}`);
  }
  const length = [...cleanName(input.name)].length;
  if (length < 1 || length > 30) return { problem: 'name' };
  if (!Number.isInteger(input.days) || input.days < 1 || input.days > 127) return { problem: 'days' };
  if (input.startMin === input.endMin) return { problem: 'same-time' };
  if (scheduleLength(input) < MIN_SCHEDULE_MIN) return { problem: 'too-short' };
  if (isNew && others.length >= MAX_SCHEDULES) return { problem: 'too-many' };
  if (input.enabled) {
    const clash = others.find((o) => o.enabled && schedulesOverlap(input, o));
    if (clash) return { problem: 'overlap', with: clash.name };
  }
  return null;
}

/** What the editor shows; null means only "Lưu disabled", with no message (APP_FLOW › Lịch). */
export function scheduleMessage(p: ScheduleProblem | null): string | null {
  if (!p) return null;
  switch (p.problem) {
    case 'same-time':
      return 'Giờ kết thúc phải khác giờ bắt đầu';
    case 'too-short':
      return 'Lịch cần dài ít nhất 15 phút';
    case 'too-many':
      return 'Tối đa 3 lịch';
    case 'overlap':
      return `Trùng giờ với lịch ${p.with}`;
    default:
      return null;
  }
}

// ── Permissions ──────────────────────────────────────────────────────────

export type Action =
  | 'start-session'
  | 'end-early'
  | 'emergency'
  | 'edit-lists' // the block list, schedules and keys
  | 'change-goal-or-mode'
  | 'change-parent-code';

/** What the store has already checked: a paired key's hash, a fresh code proof, or nothing. */
export type Proof = 'none' | 'key' | 'code';

export type Refusal =
  | 'needs-key'
  | 'needs-parent'
  | 'blocked'
  | 'not-blocking'
  | 'timed-only'
  | 'none-left'
  | 'toi-only'
  | 'nha-only';

export interface Situation {
  mode: Mode;
  blocking: boolean;
  emergencyLeft: number;
  sessionMinutes?: SessionLength;
}

/** BACKEND_STRUCTURE › Auth and permissions, one case per row. Null means allowed. */
export function refusal(action: Action, s: Situation, proof: Proof): Refusal | null {
  const parent = proof !== 'none';
  switch (action) {
    case 'start-session':
      if (s.blocking) return 'blocked';
      return s.mode === 'nha' && s.sessionMinutes === null ? 'timed-only' : null; // rule 3
    case 'end-early':
      if (!s.blocking) return 'not-blocking';
      if (s.mode === 'toi') return proof === 'key' ? null : 'needs-key';
      return parent ? null : 'needs-parent';
    case 'emergency':
      if (s.mode === 'nha') return 'toi-only';
      if (!s.blocking) return 'not-blocking';
      return s.emergencyLeft >= 1 ? null : 'none-left';
    case 'edit-lists':
      if (s.blocking) return 'blocked'; // rules 2 and 4
      return s.mode === 'nha' && !parent ? 'needs-parent' : null;
    case 'change-goal-or-mode':
      return s.mode === 'nha' && !parent ? 'needs-parent' : null;
    case 'change-parent-code':
      if (s.mode === 'toi') return 'nha-only';
      return parent ? null : 'needs-parent';
  }
}
