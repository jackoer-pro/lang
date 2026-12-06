// A "day" is the phone's local calendar day (BACKEND_STRUCTURE › Data model). Days are moved
// with the calendar, not by adding 24 hours, so a clock change can't shift a day's edges.

/** Local midnight at the start of the day that contains `ms`. */
export function dayStart(ms: number): number {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** Local midnight `n` calendar days after the day that contains `ms` (n may be negative). */
export function addDays(ms: number, n: number): number {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).getTime();
}
