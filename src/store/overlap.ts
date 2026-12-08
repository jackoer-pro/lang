// APP_FLOW rule 5: two enabled schedules may not share a single minute, on any day.
//
// How a schedule is written:
// - days: a bit mask, bit 0 = T2 (Monday) … bit 6 = CN (Sunday). T2 + T4 = 0b0000101 = 5.
// - startMin, endMin: minutes after midnight, 0–1439, never equal.
// - endMin < startMin means overnight: a run that starts on day d ends on the next day. A run
//   that starts on CN ends on T2 (the week wraps around).
// - Runs are half-open, [start, end): one that ends at 06:00 doesn't overlap one that starts
//   at 06:00.
//
// The tests are in store.test.ts › schedulesOverlap.

export interface ScheduleTimes {
  days: number;
  startMin: number;
  endMin: number;
}

const DAY = 1440;
const WEEK = 7 * DAY;

/** Each run as [start, length] in minutes from T2 00:00, on a week that wraps from CN to T2. */
function runs(s: ScheduleTimes): [number, number][] {
  const length = (s.endMin - s.startMin + DAY) % DAY; // overnight runs pass midnight
  const out: [number, number][] = [];
  for (let day = 0; day < 7; day++) if ((s.days >> day) & 1) out.push([day * DAY + s.startMin, length]);
  return out;
}

export function schedulesOverlap(a: ScheduleTimes, b: ScheduleTimes): boolean {
  // On a circle, two runs share a minute when either starts inside the other: the distance
  // forward from one start to the other is less than the first run's length (half-open, so
  // a run ending at 06:00 doesn't clash with one starting at 06:00).
  return runs(a).some(([aStart, aLength]) =>
    runs(b).some(([bStart, bLength]) => (bStart - aStart + WEEK) % WEEK < aLength || (aStart - bStart + WEEK) % WEEK < bLength),
  );
}
