// Plan step 3's expected results (IMPLEMENTATION_PLAN), run against a real SQLite database in
// memory with a clock the tests move. 1 January 2027 is a Friday.
import { schedulesOverlap, type ScheduleTimes } from './overlap';
import { scheduleMessage, type Mode, type ScheduleInput } from './rules';
import { createStore, type Store } from './store';
import { memoryVault } from './testing/memoryVault';
import { nodeDb } from './testing/nodeDb';

const KEY = 'a'.repeat(64);
const [T2, T3, T7, CN] = [1 << 0, 1 << 1, 1 << 5, 1 << 6];
const EVERY_DAY = 0b1111111;
const hm = (h: number, m = 0) => h * 60 + m;
const jan = (day: number, h = 0, m = 0) => new Date(2027, 0, day, h, m).getTime();

async function open(mode: Mode = 'toi') {
  const db = nodeDb();
  let t = jan(1, 8);
  const store = await createStore(db, memoryVault(), () => t);
  await store.finishSetup(mode);
  await db.runAsync(`INSERT INTO keys (hash, kind, name, paired_at) VALUES (?, 'drop', 'Giọt nước', ?)`, [KEY, t]);
  const at = (ms: number) => {
    t = ms;
  };
  return { store, db, at };
}

/** A "Đến khi chạm" session from `from` to `to`, ended with the paired drop. */
async function focus(store: Store, at: (ms: number) => void, from: number, to: number) {
  at(from);
  expect(await store.startSession(null)).toMatchObject({ ok: true });
  at(to);
  expect(await store.endEarly({ key: KEY })).toEqual({ ok: true });
}

const schedule = (over: Partial<ScheduleInput> = {}): ScheduleInput => ({
  name: 'Giờ học',
  days: T3,
  startMin: hm(8),
  endMin: hm(10),
  enabled: true,
  ...over,
});

describe('focus time', () => {
  test('a session 23:30 → 00:30 inside a schedule: 30 minutes on each day, nothing counted twice', async () => {
    const { store, at } = await open();
    const saved = await store.saveSchedule(schedule({ name: 'Tối', days: EVERY_DAY, startMin: hm(23, 45), endMin: hm(0, 15) }));
    if (!saved.ok) throw new Error('not saved');
    at(jan(5, 23, 30));
    await store.startSession(60); // until 00:30
    await store.recordScheduleRun(saved.id, jan(5, 23, 45), jan(6, 0, 15)); // inside the session
    at(jan(6, 9));
    const [jan5, jan6] = await store.days(2);
    expect([jan5!.focusMin, jan6!.focusMin]).toEqual([30, 30]);
    expect(await store.activeBlocks()).toEqual([]); // both ended by time
  });

  test('a running "Đến khi chạm" session counts up to now', async () => {
    const { store, at } = await open();
    at(jan(2, 9));
    await store.startSession(null);
    at(jan(2, 9, 45));
    expect(await store.today()).toMatchObject({ focusMin: 45, met: false });
  });

  test('a block ended by switching off Screen Time counts nothing', async () => {
    const { store, at } = await open();
    at(jan(2, 9));
    await store.startSession(null);
    at(jan(2, 10));
    await store.screenTimeOff();
    expect((await store.today()).focusMin).toBe(0);
  });
});

describe('goal history', () => {
  test('goal changed from 2 to 3 hours today: yesterday is still judged at 2 hours', async () => {
    const { store, at } = await open();
    await focus(store, at, jan(5, 10), jan(5, 12, 30)); // 150 minutes
    at(jan(6, 9));
    expect(await store.setGoal(3)).toEqual({ ok: true });
    await focus(store, at, jan(6, 10), jan(6, 12, 30)); // 150 minutes
    const [jan5, jan6] = await store.days(2);
    expect(jan5).toMatchObject({ focusMin: 150, goalMin: 120, met: true });
    expect(jan6).toMatchObject({ focusMin: 150, goalMin: 180, met: false });
  });

  test('the goal is whole hours from 1 to 8', async () => {
    const { store } = await open();
    await expect(store.setGoal(0)).rejects.toThrow(RangeError);
    await expect(store.setGoal(2.5)).rejects.toThrow(RangeError);
    await expect(store.setGoal(9)).rejects.toThrow(RangeError);
  });
});

describe('streak', () => {
  test('an emergency unlock today keeps it; switching off Screen Time ends it and uses one unlock', async () => {
    const { store, at } = await open();
    for (const d of [1, 2, 3, 4]) await focus(store, at, jan(d, 9), jan(d, 11));
    at(jan(4, 12));
    await store.startSession(null);
    at(jan(4, 12, 30));
    expect(await store.emergencyUnlock()).toEqual({ ok: true });
    at(jan(4, 13));
    expect(await store.streak()).toEqual({ current: 4, best: 4 });
    expect((await store.emergency()).left).toBe(2);

    at(jan(4, 14));
    await store.startSession(null);
    at(jan(4, 14, 20));
    expect(await store.screenTimeOff()).toEqual({ ended: 1 });
    expect(await store.streak()).toEqual({ current: 0, best: 4 }); // the best never goes down
    expect((await store.emergency()).left).toBe(1);
    expect((await store.today()).focusMin).toBe(150); // 9–11 and 12–12:30, not 14–14:20

    await focus(store, at, jan(5, 9), jan(5, 11));
    expect(await store.streak()).toEqual({ current: 1, best: 4 });
  });

  test('a missed day ends it; today joins only once it meets the goal', async () => {
    const { store, at } = await open();
    await focus(store, at, jan(1, 9), jan(1, 11));
    await focus(store, at, jan(2, 9), jan(2, 11));
    await focus(store, at, jan(3, 9), jan(3, 10)); // 1 hour: missed
    at(jan(4, 9));
    await store.startSession(null);
    at(jan(4, 10));
    expect(await store.streak()).toEqual({ current: 0, best: 2 });
    at(jan(4, 11));
    await store.endEarly({ key: KEY });
    expect(await store.streak()).toEqual({ current: 1, best: 2 });
  });

  test('today not met yet: the streak is the run up to yesterday', async () => {
    const { store, at } = await open();
    await focus(store, at, jan(1, 9), jan(1, 11));
    await focus(store, at, jan(2, 9), jan(2, 11));
    at(jan(3, 8));
    expect(await store.streak()).toEqual({ current: 2, best: 2 });
  });

  test('switching off Screen Time with nothing blocked changes nothing', async () => {
    const { store, at } = await open();
    await focus(store, at, jan(1, 9), jan(1, 11));
    at(jan(1, 12));
    expect(await store.screenTimeOff()).toEqual({ ended: 0 });
    expect(await store.streak()).toEqual({ current: 1, best: 1 });
    expect((await store.emergency()).left).toBe(3);
  });
});

describe('emergency', () => {
  test('3 unlocks used on days 1, 10 and 20: 0 left, and 1 back on day 29', async () => {
    const { store, at } = await open();
    for (const d of [1, 10, 20]) {
      at(jan(d, 9));
      await store.startSession(null);
      at(jan(d, 9, 5));
      expect(await store.emergencyUnlock()).toEqual({ ok: true });
    }
    expect(await store.emergency()).toEqual({ left: 0, refillAt: jan(29) });
    at(jan(20, 10));
    await store.startSession(null);
    expect(await store.emergencyUnlock()).toEqual({ ok: false, error: 'none-left' });
    at(jan(28, 23, 59));
    expect((await store.emergency()).left).toBe(0);
    at(jan(29));
    expect(await store.emergency()).toEqual({ left: 1, refillAt: jan(38) }); // day 10 + 28 = 7 February
  });

  test('only during a block', async () => {
    const { store } = await open();
    expect(await store.emergencyUnlock()).toEqual({ ok: false, error: 'not-blocking' });
  });
});

describe('overlap', () => {
  test('CN 22:00 → 06:00 against T2 05:00 → 07:00: overlap, Lưu disabled with "Trùng giờ với lịch …"', async () => {
    const { store } = await open();
    await store.saveSchedule(schedule({ name: 'Giờ ngủ', days: CN, startMin: hm(22), endMin: hm(6) }));
    const monday = schedule({ days: T2, startMin: hm(5), endMin: hm(7) });
    const problem = await store.checkSchedule(monday);
    expect(problem).toEqual({ problem: 'overlap', with: 'Giờ ngủ' });
    expect(scheduleMessage(problem)).toBe('Trùng giờ với lịch Giờ ngủ');
    expect(await store.saveSchedule(monday)).toEqual({ ok: false, error: 'invalid', problem });
    expect(await store.schedules()).toHaveLength(1);
  });
});

describe('schedulesOverlap', () => {
  const s = (days: number, startMin: number, endMin: number): ScheduleTimes => ({ days, startMin, endMin });
  test.each([
    ["the plan's case: CN 22:00 → 06:00 runs into T2 05:00", s(CN, hm(22), hm(6)), s(T2, hm(5), hm(7)), true],
    ['the same day and hours', s(T3, hm(8), hm(10)), s(T3, hm(8), hm(10)), true],
    ['one inside the other', s(T3, hm(8), hm(12)), s(T3, hm(9), hm(10)), true],
    ['the same hours on different days', s(T2, hm(8), hm(10)), s(T3, hm(8), hm(10)), false],
    ['one ends as the other starts', s(T3, hm(8), hm(10)), s(T3, hm(10), hm(12)), false],
    ['an overnight run ends as the next one starts', s(CN, hm(22), hm(6)), s(T2, hm(6), hm(7)), false],
    ['T2 night into T3 morning', s(T2, hm(23), hm(1)), s(T3, hm(0, 30), hm(2)), true],
    ['T2 night against T2 early morning (before it)', s(T2, hm(23), hm(1)), s(T2, hm(0, 30), hm(2)), false],
    ['two overnight runs on the same night', s(T7, hm(22), hm(6)), s(T7, hm(23), hm(2)), true],
    ['T7 night into CN', s(T7, hm(23), hm(2)), s(CN, hm(1), hm(3)), true],
    ['every day against one day', s(EVERY_DAY, hm(12), hm(13)), s(T3, hm(12, 30), hm(14)), true],
    ['nearly 24 hours, ending at midnight', s(T2, hm(0, 10), hm(0)), s(T3, hm(0, 5), hm(0, 9)), false],
  ])('%s → %p', (_name, a, b, expected) => {
    expect(schedulesOverlap(a, b)).toBe(expected);
    expect(schedulesOverlap(b, a)).toBe(expected);
  });
});

describe('schedule rules', () => {
  test('name: 1–30 characters after trimming, Vietnamese letters counted once', async () => {
    const { store } = await open();
    expect(await store.checkSchedule(schedule({ name: '   ' }))).toEqual({ problem: 'name' });
    expect(await store.checkSchedule(schedule({ name: 'x'.repeat(31) }))).toEqual({ problem: 'name' });
    expect(await store.checkSchedule(schedule({ name: 'ắ'.normalize('NFD').repeat(30) }))).toBeNull();
  });

  test('at least one day; start and end differ; at least 15 minutes, overnight included', async () => {
    const { store } = await open();
    expect(await store.checkSchedule(schedule({ days: 0 }))).toEqual({ problem: 'days' });
    const same = await store.checkSchedule(schedule({ startMin: hm(8), endMin: hm(8) }));
    expect(scheduleMessage(same)).toBe('Giờ kết thúc phải khác giờ bắt đầu');
    const short = await store.checkSchedule(schedule({ startMin: hm(8), endMin: hm(8, 14) }));
    expect(scheduleMessage(short)).toBe('Lịch cần dài ít nhất 15 phút');
    expect(await store.checkSchedule(schedule({ startMin: hm(8), endMin: hm(8, 15) }))).toBeNull();
    expect(await store.checkSchedule(schedule({ startMin: hm(23, 50), endMin: hm(0, 5) }))).toBeNull();
  });

  test('at most 3 schedules', async () => {
    const { store } = await open();
    for (const name of ['A', 'B', 'C']) expect(await store.saveSchedule(schedule({ name, enabled: false }))).toMatchObject({ ok: true });
    expect(await store.checkSchedule(schedule({ name: 'D' }))).toEqual({ problem: 'too-many' });
  });

  test('a switched-off schedule never clashes, and a schedule never clashes with itself', async () => {
    const { store } = await open();
    const off = await store.saveSchedule(schedule({ name: 'Tắt', enabled: false }));
    if (!off.ok) throw new Error('not saved');
    expect(await store.checkSchedule(schedule({ name: 'Bật' }))).toBeNull();
    expect(await store.saveSchedule(schedule({ name: 'Tắt', enabled: true }), { id: off.id })).toEqual({ ok: true, id: off.id });
  });

  test('read-only while a block is on (rule 2)', async () => {
    const { store, at } = await open();
    at(jan(2, 9));
    await store.startSession(30);
    expect(await store.saveSchedule(schedule())).toEqual({ ok: false, error: 'blocked' });
    at(jan(2, 9, 30)); // the session has ended by time
    expect(await store.saveSchedule(schedule())).toMatchObject({ ok: true });
  });

  test("a key ends only today's run of a schedule", async () => {
    const { store, at } = await open();
    const saved = await store.saveSchedule(schedule({ days: EVERY_DAY, startMin: hm(20), endMin: hm(21, 30) }));
    if (!saved.ok) throw new Error('not saved');
    await store.recordScheduleRun(saved.id, jan(2, 20), jan(2, 21, 30));
    at(jan(2, 20, 15));
    expect(await store.endEarly({ key: KEY })).toEqual({ ok: true });
    expect((await store.schedules())[0]).toMatchObject({ enabled: true, skipUntil: jan(2, 21, 30) });
    expect((await store.today()).focusMin).toBe(15);
  });
});

describe('lang.db', () => {
  test('opening twice keeps the data (migrations run once)', async () => {
    const db = nodeDb();
    const vault = memoryVault();
    const first = await createStore(db, vault, () => jan(1, 8));
    await first.finishSetup('nha');
    const second = await createStore(db, vault, () => jan(1, 9));
    expect(await second.settings()).toMatchObject({ mode: 'nha', setupDoneAt: jan(1, 8) });
    expect(await db.getFirstAsync('PRAGMA user_version', [])).toEqual({ user_version: 1 });
  });
});
