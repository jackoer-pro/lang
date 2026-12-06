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
// The tests are in store.test.ts › schedulesOverlap (they fail until this is written).

export interface ScheduleTimes {
  days: number;
  startMin: number;
  endMin: number;
}

export function schedulesOverlap(a: ScheduleTimes, b: ScheduleTimes): boolean {
  // TODO(you): plan step 3, your part, about 5–10 lines. See the note in the chat.
  throw new Error(`schedulesOverlap is not written yet (${a.days}, ${b.days})`);
}
