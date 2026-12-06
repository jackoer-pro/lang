// The only door to notifications (TECH_STACK › Rules; BACKEND_STRUCTURE › API). Local only: the
// app never registers for push (app.config.ts turns the push entitlement off).
// This file runs in the web preview; notifications.ios.ts is the iPhone version (Metro picks it by
// platform). Both export the same names.

export type NotificationPermission = 'granted' | 'denied' | 'undetermined';

/**
 * The id of the last notification the owner tapped to open the app, or null. The block screen's
 * "Mở Lắng" button posts one (APP_FLOW › Block screen). A browser has no notification centre.
 */
export function useTappedNotification(): string | null {
  return null;
}

/** Asks once for permission to show reminders and the block screen's "Mở Lắng" notice. */
export async function requestPermission(): Promise<NotificationPermission> {
  return 'undetermined';
}
