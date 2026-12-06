// Screen Time on iPhone, through react-native-device-activity (ADR 0001, TECH_STACK).
// Strict mode comes from our patch: the library turns "deny app removal" on whenever
// anything is shielded (patches/react-native-device-activity+0.6.1.patch).
import { useCallback } from 'react';
import * as ScreenTime from 'react-native-device-activity';

import type {
  AuthStatus,
  BlockEndReason,
  ListPickerProps,
  ListSummary,
  ScheduleRow,
  SessionLength,
} from './blocking.types';
import { type ClockTime, monitorsForAll, SESSION_MONITOR } from './monitors';

export type { AuthStatus, BlockEndReason, ListPickerProps, ListSummary, ScheduleRow, SessionLength };

/** The one block list, saved by Apple's picker in the App Group (BACKEND_STRUCTURE › stores). */
const LIST_ID = 'lang-list';

const stone = { red: 0xf1, green: 0xec, blue: 0xe4 };
const text = { red: 0x2b, green: 0x29, blue: 0x26 };
const muted = { red: 0x68, green: 0x62, blue: 0x5b };
const ink = { red: 0x34, green: 0x31, blue: 0x2d };

/** The block screen, from the board "Màn hình khoá Lắng" (APP_FLOW › Screens). */
function setUpShield() {
  ScreenTime.updateShield(
    {
      backgroundColor: stone,
      backgroundBlurStyle: ScreenTime.UIBlurEffectStyle.systemUltraThinMaterialLight,
      title: '{applicationOrDomainDisplayName} đang lắng.',
      titleColor: text,
      subtitle: '“Nước lắng thì trong.”',
      subtitleColor: muted,
      iconSystemName: 'drop',
      iconTint: ink,
      primaryButtonLabel: 'Để sau',
      primaryButtonLabelColor: stone,
      primaryButtonBackgroundColor: ink,
      secondaryButtonLabel: 'Mở Lắng',
      secondaryButtonLabelColor: ink,
    },
    {
      primary: { behavior: 'close', actions: [] },
      secondary: {
        behavior: 'defer',
        actions: [
          {
            type: 'sendNotification',
            payload: {
              title: 'Lắng',
              body: 'Chạm để mở Lắng, rồi chạm giọt nước.',
              sound: 'default',
              userInfo: { url: 'lang://scan' },
            },
          },
        ],
      },
    },
  );
}

const STATUS: Record<number, AuthStatus> = { 0: 'not-determined', 1: 'denied', 2: 'approved' };

export async function authStatus(): Promise<AuthStatus> {
  return STATUS[ScreenTime.getAuthorizationStatus()] ?? 'not-determined';
}

export async function requestAuth(): Promise<AuthStatus> {
  await ScreenTime.requestAuthorization('individual');
  return authStatus();
}

export function listSummary(): ListSummary {
  const meta = ScreenTime.activitySelectionMetadata({ activitySelectionId: LIST_ID });
  return { apps: meta?.applicationCount ?? 0, categories: meta?.categoryCount ?? 0, websites: meta?.webDomainCount ?? 0 };
}

export function ListPicker({ visible, onClose }: ListPickerProps) {
  const close = useCallback(() => onClose(listSummary()), [onClose]);
  if (!visible) return null;
  return (
    <ScreenTime.DeviceActivitySelectionSheetViewPersisted
      familyActivitySelectionId={LIST_ID}
      headerText="Chọn ứng dụng và trang web cần lắng"
      onDismissRequest={close}
    />
  );
}

export function isBlocking(): boolean {
  return ScreenTime.isShieldActive();
}

/** Blocks now; a timed session also gets a monitor that lifts the block while Lắng is closed. */
export async function startSession(minutes: SessionLength): Promise<void> {
  setUpShield();
  ScreenTime.blockSelection({ activitySelectionId: LIST_ID }, 'session');
  if (minutes === null) return;
  const now = new Date();
  const end = new Date(now.getTime() + minutes * 60_000);
  ScreenTime.configureActions({
    activityName: SESSION_MONITOR,
    callbackName: 'intervalDidEnd',
    actions: [{ type: 'unblockSelection', familyActivitySelectionId: LIST_ID }],
  });
  await ScreenTime.startMonitoring(
    SESSION_MONITOR,
    { intervalStart: dateParts(now), intervalEnd: dateParts(end), repeats: false },
    [],
  );
}

export async function endBlock(_by: BlockEndReason): Promise<void> {
  ScreenTime.unblockSelection({ activitySelectionId: LIST_ID }, 'end');
  ScreenTime.stopMonitoring([SESSION_MONITOR]);
}

/** Replaces every schedule monitor with the enabled schedules. Returns how many monitors they use. */
export async function syncSchedules(schedules: ScheduleRow[]): Promise<number> {
  const monitors = monitorsForAll(schedules);
  const old = ScreenTime.getActivities().filter((name) => name !== SESSION_MONITOR);
  if (old.length) ScreenTime.stopMonitoring(old);
  setUpShield();
  for (const m of monitors) {
    ScreenTime.configureActions({
      activityName: m.name,
      callbackName: 'intervalDidStart',
      actions: [{ type: 'blockSelection', familyActivitySelectionId: LIST_ID }],
    });
    ScreenTime.configureActions({
      activityName: m.name,
      callbackName: 'intervalDidEnd',
      actions: [{ type: 'unblockSelection', familyActivitySelectionId: LIST_ID }],
    });
    await ScreenTime.startMonitoring(m.name, { intervalStart: clock(m.start), intervalEnd: clock(m.end), repeats: true }, []);
  }
  return monitors.length;
}

export function activeMonitors(): string[] {
  return ScreenTime.getActivities();
}

function clock(t: ClockTime) {
  return t.weekday === undefined ? { hour: t.hour, minute: t.minute } : { weekday: t.weekday, hour: t.hour, minute: t.minute };
}

function dateParts(d: Date) {
  return {
    year: d.getFullYear(),
    month: d.getMonth() + 1,
    day: d.getDate(),
    hour: d.getHours(),
    minute: d.getMinutes(),
    second: d.getSeconds(),
  };
}
