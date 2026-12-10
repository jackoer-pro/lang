// Sample numbers for the Lắng and Tiến bộ tabs, built ahead of their plan steps (2026-12-09).
// Step 8 replaces them with real sessions and Step 11 with the store's totals.

export const goalMinutes = 120;
export const todayMinutes = 72;
export const longBen = 5;
export const longestStreak = 9;
export const blockList = { apps: 6, webs: 2 };
export const emergencyLeft = 3;

/** The last 30 days, today (Wednesday 9/12) last. */
const MONTH_MINUTES = [
  0, 95, 130, 0, 60, 150, 125, 140, 80, 0, 110, 135, 160, 45, 120, 125, 90, 170, 140, 0, 130, 125, 150,
  100, 172, 166, 200, 180, 186, 72,
];

const WEEK_DAYS = ['T5', 'T6', 'T7', 'CN', 'T2', 'T3', 'T4'];

export const week = MONTH_MINUTES.slice(-7).map((minutes, i) => ({ day: WEEK_DAYS[i]!, minutes }));
export const month = MONTH_MINUTES.map((minutes, i) => ({
  day: i === 0 ? '10/11' : i === MONTH_MINUTES.length - 1 ? '9/12' : '',
  minutes,
}));
