// Types shared by blocking.tsx (web preview and tests) and blocking.ios.tsx (iPhone).
import type { ComponentType } from 'react';

export type AuthStatus = 'approved' | 'denied' | 'not-determined';

/** Counts only: Lắng never sees app names (Apple's picker keeps them opaque). */
export type ListSummary = { apps: number; categories: number; websites: number };

/** Session lengths in minutes; null is "Đến khi chạm" (not allowed in Nhà, APP_FLOW rule 3). */
export type SessionLength = 30 | 60 | 120 | null;

export type BlockEndReason = 'key' | 'code' | 'time' | 'emergency' | 'screen_time_off';

/** A schedule as stored (BACKEND_STRUCTURE › schedules). `days`: bit 0 = T2 … bit 6 = CN. */
export type ScheduleRow = { id: number; days: number; startMin: number; endMin: number; enabled: boolean };

/** Apple's app picker, shown as a sheet. It saves the list itself; Lắng only learns the counts. */
export type ListPickerProps = { visible: boolean; onClose: (summary: ListSummary) => void };
export type ListPicker = ComponentType<ListPickerProps>;
