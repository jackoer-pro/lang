// The only door to Screen Time (TECH_STACK › Rules; BACKEND_STRUCTURE › API).
// This file runs in the web preview and in tests; blocking.ios.tsx is the iPhone version
// (Metro picks it by platform). Both export the same names and types.
import { useEffect } from 'react';

import type {
  AuthStatus,
  BlockEndReason,
  ListPickerProps,
  ListSummary,
  ScheduleRow,
  SessionLength,
} from './blocking.types';
import { monitorsForAll } from './monitors';

export type { AuthStatus, BlockEndReason, ListPickerProps, ListSummary, ScheduleRow, SessionLength };

/** The boards' sample list, so previews look like the real app. */
const SAMPLE_LIST: ListSummary = { apps: 6, categories: 0, websites: 2 };
let blocked = false;

export async function authStatus(): Promise<AuthStatus> {
  return 'approved';
}

/** Shows Apple's Screen Time prompt on iPhone. */
export async function requestAuth(): Promise<AuthStatus> {
  return 'approved';
}

export function listSummary(): ListSummary {
  return SAMPLE_LIST;
}

/** Apple's app picker. In a browser it closes at once with the sample list. */
export function ListPicker({ visible, onClose }: ListPickerProps) {
  useEffect(() => {
    if (visible) onClose(SAMPLE_LIST);
  }, [visible, onClose]);
  return null;
}

export function isBlocking(): boolean {
  return blocked;
}

export async function startSession(_minutes: SessionLength): Promise<void> {
  blocked = true;
}

export async function endBlock(_by: BlockEndReason): Promise<void> {
  blocked = false;
}

/** Re-registers the enabled schedules with iOS. Returns how many monitors they use. */
export async function syncSchedules(schedules: ScheduleRow[]): Promise<number> {
  return monitorsForAll(schedules).length;
}

/** Names of the monitors iOS is running (development log). */
export function activeMonitors(): string[] {
  return [];
}
