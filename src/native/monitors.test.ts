import { appleWeekday, MAX_MONITORS, monitorsFor, monitorsForAll } from './monitors';

const T2_T6 = 0b0011111;
const CN = 0b1000000;
const SIX_DAYS = 0b0111111;

describe('appleWeekday', () => {
  test('T2 is Monday (2), T7 is Saturday (7), CN is Sunday (1)', () => {
    expect([0, 1, 2, 3, 4, 5, 6].map(appleWeekday)).toEqual([2, 3, 4, 5, 6, 7, 1]);
  });
});

describe('monitorsFor', () => {
  test('every day is one daily monitor with no weekday', () => {
    expect(monitorsFor({ id: 1, days: 0b1111111, startMin: 21 * 60 + 30, endMin: 6 * 60, enabled: true })).toEqual([
      { name: 'schedule-1', start: { hour: 21, minute: 30 }, end: { hour: 6, minute: 0 } },
    ]);
  });

  test('T2–T6 is 5 weekly monitors, Monday to Friday', () => {
    const m = monitorsFor({ id: 2, days: T2_T6, startMin: 8 * 60, endMin: 11 * 60, enabled: true });
    expect(m.map((x) => x.start.weekday)).toEqual([2, 3, 4, 5, 6]);
    expect(m.every((x) => x.end.weekday === x.start.weekday)).toBe(true);
  });

  test('CN 22:00 → 06:00 ends on Monday', () => {
    expect(monitorsFor({ id: 3, days: CN, startMin: 22 * 60, endMin: 6 * 60, enabled: true })).toEqual([
      { name: 'schedule-3-d6', start: { weekday: 1, hour: 22, minute: 0 }, end: { weekday: 2, hour: 6, minute: 0 } },
    ]);
  });

  test('T7 overnight ends on Sunday', () => {
    const [m] = monitorsFor({ id: 4, days: 0b0100000, startMin: 23 * 60, endMin: 60, enabled: true });
    expect(m?.start.weekday).toBe(7);
    expect(m?.end.weekday).toBe(1);
  });

  test('a switched-off schedule has no monitors', () => {
    expect(monitorsFor({ id: 5, days: T2_T6, startMin: 0, endMin: 60, enabled: false })).toEqual([]);
  });
});

describe('Apple limit of 20', () => {
  test('the worst case, 3 schedules on 6 days, leaves room for a session', () => {
    const three = [1, 2, 3].map((id) => ({ id, days: SIX_DAYS, startMin: id * 60, endMin: id * 60 + 30, enabled: true }));
    expect(monitorsForAll(three)).toHaveLength(18);
    expect(18 + 1).toBeLessThanOrEqual(MAX_MONITORS);
  });

  test('more than 19 schedule monitors is refused', () => {
    const four = [1, 2, 3, 4].map((id) => ({ id, days: SIX_DAYS, startMin: 0, endMin: 30, enabled: true }));
    expect(() => monitorsForAll(four)).toThrow('Too many monitors');
  });
});
