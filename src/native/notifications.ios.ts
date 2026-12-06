// iPhone version of notifications.ts: same names, backed by expo-notifications.
import * as Notifications from 'expo-notifications';

import type { NotificationPermission } from './notifications';

export type { NotificationPermission } from './notifications';

export function useTappedNotification(): string | null {
  return Notifications.useLastNotificationResponse()?.notification.request.identifier ?? null;
}

export async function requestPermission(): Promise<NotificationPermission> {
  return (await Notifications.requestPermissionsAsync()).status as NotificationPermission;
}
