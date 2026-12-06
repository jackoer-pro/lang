// How Lắng's schedules become Apple DeviceActivity monitors (TECH_STACK › The spike settles, point 3).
// Apple allows at most 20 monitored activities per app. "Every day" needs 1 monitor; chosen days
// need 1 per day (a weekly repeat). So 3 schedules on 6 days each plus a session is 3 × 6 + 1 = 19.
import type { ScheduleRow } from './blocking.types';

export const MAX_MONITORS = 20;
export const SESSION_MONITOR = 'session';
const EVERY_DAY = 0b1111111;

/** Apple's DateComponents weekday: 1 = Sunday (CN) … 7 = Saturday (T7). */
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type ClockTime = { weekday?: Weekday; hour: number; minute: number };
export type Monitor = { name: string; start: ClockTime; end: ClockTime };

/** Our day bit (0 = T2 … 6 = CN) as Apple's weekday. */
export function appleWeekday(bit: number): Weekday {
  return (((bit + 1) % 7) + 1) as Weekday;
}

function nextWeekday(day: Weekday): Weekday {
  return ((day % 7) + 1) as Weekday;
}

export function monitorsFor(schedule: ScheduleRow): Monitor[] {
  if (!schedule.enabled || schedule.days === 0) return [];
  const start = { hour: Math.floor(schedule.startMin / 60), minute: schedule.startMin % 60 };
  const end = { hour: Math.floor(schedule.endMin / 60), minute: schedule.endMin % 60 };
  if ((schedule.days & EVERY_DAY) === EVERY_DAY) {
    // One daily monitor; Apple wraps an end before the start into the next day.
    return [{ name: `schedule-${schedule.id}`, start, end }];
  }
  const overnight = schedule.endMin < schedule.startMin;
  const monitors: Monitor[] = [];
  for (let bit = 0; bit < 7; bit++) {
    if (!(schedule.days & (1 << bit))) continue;
    const day = appleWeekday(bit);
    monitors.push({
      name: `schedule-${schedule.id}-d${bit}`,
      start: { weekday: day, ...start },
      end: { weekday: overnight ? nextWeekday(day) : day, ...end },
    });
  }
  return monitors;
}

/** Every monitor for the enabled schedules, plus one slot kept free for a session. */
export function monitorsForAll(schedules: ScheduleRow[]): Monitor[] {
  const all = schedules.flatMap(monitorsFor);
  if (all.length > MAX_MONITORS - 1) {
    throw new Error(`Too many monitors: ${all.length} (Apple allows ${MAX_MONITORS}, one kept for sessions)`);
  }
  return all;
}
