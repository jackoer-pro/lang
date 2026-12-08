// Abuse tests for BACKEND_STRUCTURE › Auth and permissions: in Nhà nothing changes without a
// parent's key or a right Mã bố mẹ, and a made-up key or code proof is no better than none.
// Runs in Jest (it uses the store); `node --test` runs the .mjs files beside it.
import { issueCodeProof, spendCodeProof, type CodeProof } from '../../src/store/proofs';
import { createStore, type Auth, type Store } from '../../src/store/store';
import { memoryVault } from '../../src/store/testing/memoryVault';
import { nodeDb } from '../../src/store/testing/nodeDb';

const KEY = 'b'.repeat(64);
const TABLES = ['keys', 'schedules', 'blocks', 'emergency_uses', 'goal_changes', 'settings'];

async function nha({ blocking }: { blocking: boolean }) {
  const db = nodeDb();
  let t = new Date(2027, 0, 4, 8).getTime();
  const store = await createStore(db, memoryVault(), () => t);
  await store.finishSetup('nha');
  await db.runAsync(`INSERT INTO keys (hash, kind, name, paired_at) VALUES (?, 'drop', 'Giọt nước', ?)`, [KEY, t]);
  const saved = await store.saveSchedule(
    { name: 'Giờ học', days: 1, startMin: 8 * 60, endMin: 10 * 60, enabled: false },
    { auth: { key: KEY } },
  );
  if (!saved.ok) throw new Error('setup failed');
  if (blocking) {
    t += 60_000;
    await store.startSession(30);
  }
  const snapshot = () => Promise.all(TABLES.map((table) => db.getAllAsync(`SELECT * FROM ${table}`, [])));
  return { store, snapshot, scheduleId: saved.id };
}

type Act = (store: Store, auth: Auth | undefined, scheduleId: number) => Promise<{ ok: boolean }>;

const NHA_ACTIONS: [string, boolean, Act][] = [
  ['switch to Tôi', false, (s, auth) => s.setMode('toi', auth)],
  ['change the goal', false, (s, auth) => s.setGoal(3, auth)],
  ['add a schedule', false, (s, auth) => s.saveSchedule({ name: 'Tối', days: 2, startMin: 1200, endMin: 1290, enabled: true }, { auth })],
  ['delete a schedule', false, (s, auth, id) => s.deleteSchedule(id, auth)],
  ['edit the block list', false, (s, auth) => s.permit('edit-lists', auth)],
  ['change the Mã bố mẹ', false, (s, auth) => s.permit('change-parent-code', auth)],
  ['end a block early', true, (s, auth) => s.endEarly(auth as Auth)],
];

const NOT_A_PARENT: [string, Auth | undefined][] = [
  ['no key or code', undefined],
  ['an unknown tag', { key: 'c'.repeat(64) }],
  ['a key hash with SQL in it', { key: "' OR 1=1 --" }],
  ['a made-up code proof', { code: { kind: 'code' } as CodeProof }],
];

describe.each(NHA_ACTIONS)('Nhà: %s', (_name, blocking, act) => {
  test.each(NOT_A_PARENT)('refused with %s, and nothing in lang.db changes', async (_how, auth) => {
    const { store, snapshot, scheduleId } = await nha({ blocking });
    const before = await snapshot();
    expect(await act(store, auth, scheduleId)).toEqual({ ok: false, error: 'needs-parent' });
    expect(await snapshot()).toEqual(before);
  });

  test("allowed with a parent's key", async () => {
    const { store, scheduleId } = await nha({ blocking });
    expect(await act(store, { key: KEY }, scheduleId)).toMatchObject({ ok: true });
  });

  test('allowed with a right code, and the proof is spent', async () => {
    const { store, scheduleId } = await nha({ blocking });
    const proof = issueCodeProof();
    expect(await act(store, { code: proof }, scheduleId)).toMatchObject({ ok: true });
    expect(spendCodeProof(proof)).toBe(false);
  });
});

test('Nhà: one right code is good for one change', async () => {
  const { store } = await nha({ blocking: false });
  const proof = issueCodeProof();
  expect(await store.setGoal(3, { code: proof })).toEqual({ ok: true });
  expect(await store.setGoal(4, { code: proof })).toEqual({ ok: false, error: 'needs-parent' });
});

test('Nhà: the child can start timed sessions only (rule 3)', async () => {
  const { store } = await nha({ blocking: false });
  expect(await store.startSession(null)).toEqual({ ok: false, error: 'timed-only' });
  expect(await store.startSession(30)).toMatchObject({ ok: true });
});

test('Nhà: no emergency unlocks, not even with a parent nearby', async () => {
  const { store } = await nha({ blocking: true });
  expect(await store.emergencyUnlock()).toEqual({ ok: false, error: 'toi-only' });
});

test('Tôi: ending a block early needs a paired key; a code proof is not a key', async () => {
  const db = nodeDb();
  const store = await createStore(db, memoryVault(), () => new Date(2027, 0, 4, 9).getTime());
  await store.finishSetup('toi');
  await store.startSession(null);
  expect(await store.endEarly({ code: issueCodeProof() })).toEqual({ ok: false, error: 'needs-key' });
  expect(await store.endEarly({ key: 'c'.repeat(64) })).toEqual({ ok: false, error: 'needs-key' });
});
