// Development only (APP_FLOW › Screens): the iPhone test of plan step 2. Each button runs one
// check from the plan's step 2 table and writes a line to the log, so a screen recording is the
// evidence. Release builds redirect away.
import { Redirect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import * as blocking from '@/native/blocking';
import type { ScheduleRow } from '@/native/blocking.types';
import * as keys from '@/native/keys';
import * as notifications from '@/native/notifications';
import { color, maxFontScale, radius, size, space, type } from '@/ui/tokens';

const EVERY_DAY = 0b1111111;
const SIX_DAYS = 0b0111111;

// Minutes after midnight, n minutes from now. Outside the component: reading the clock is not
// something render may do.
function inMinutes(n: number) {
  const d = new Date(Date.now() + n * 60_000);
  return d.getHours() * 60 + d.getMinutes();
}

async function statusLine() {
  const auth = await blocking.authStatus();
  const list = blocking.listSummary();
  return (
    `Thời gian sử dụng: ${auth} · ${list.apps} ứng dụng, ${list.categories} nhóm, ${list.websites} web · ` +
    `${blocking.isBlocking() ? 'ĐANG CHẶN' : 'không chặn'} · ${blocking.activeMonitors().length}/20 lịch theo dõi`
  );
}

function hhmm(d: Date) {
  return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
}

export default function Spike() {
  const insets = useSafeAreaInsets();
  const [log, setLog] = useState<string[]>([]);
  const [reads, setReads] = useState({ ok: 0, total: 0 });
  const [picking, setPicking] = useState(false);
  const [status, setStatus] = useState('');
  const tapped = notifications.useTappedNotification();
  const handled = useRef<string | null>(null);

  const write = useCallback((line: string) => {
    setLog((old) => [`${hhmm(new Date())}  ${line}`, ...old].slice(0, 40));
  }, []);

  const readKey = useCallback(async () => {
    const started = Date.now();
    const chip = await keys.readChipDev();
    const ms = Date.now() - started;
    setReads((r) => ({ ok: r.ok + (chip ? 1 : 0), total: r.total + 1 }));
    return chip ? `${(ms / 1000).toFixed(1)} giây · UID ${chip.uid} · ${chip.hash.slice(0, 12)}…` : 'không đọc được hoặc đã hủy';
  }, []);

  // T7: "Mở Lắng" on the block screen posts a notification; tapping it lands here and opens the scan.
  useEffect(() => {
    if (!tapped || handled.current === tapped) return;
    handled.current = tapped;
    write('Mở từ thông báo của màn hình chặn');
    readKey().then((line) => write(`Đọc chìa: ${line}`));
  }, [tapped, readKey, write]);

  // The status line follows the log: every new line may mean a block or a monitor changed.
  useEffect(() => {
    let live = true;
    statusLine().then((line) => live && setStatus(line));
    return () => {
      live = false;
    };
  }, [log]);

  if (!__DEV__) return <Redirect href="/lang" />;

  const run = (label: string, action: () => Promise<string | void>) => async () => {
    try {
      const result = await action();
      write(result ? `${label}: ${result}` : label);
    } catch (e) {
      write(`${label}: LỖI ${(e as Error).message}`);
    }
  };

  const actions: [string, () => Promise<string | void>][] = [
    [
      'Cho phép Thời gian sử dụng và thông báo',
      async () => {
        const auth = await blocking.requestAuth();
        return `${auth}, thông báo ${await notifications.requestPermission()}`;
      },
    ],
    ['Chọn ứng dụng', async () => setPicking(true)],
    ['Đọc chìa', readKey],
    ['Chặn 30 phút', async () => blocking.startSession(30)],
    ['Chặn đến khi chạm', async () => blocking.startSession(null)],
    ['Mở chặn', async () => blocking.endBlock('key')],
    [
      'Lịch 2 phút nữa, dài 15 phút',
      async () => {
        const start = inMinutes(2);
        const n = await blocking.syncSchedules([{ id: 1, days: EVERY_DAY, startMin: start, endMin: (start + 15) % 1440, enabled: true }]);
        return `${n} lịch theo dõi, bắt đầu ${Math.floor(start / 60)}:${String(start % 60).padStart(2, '0')}`;
      },
    ],
    [
      'Lịch qua đêm 22:00 → 06:00',
      async () => `${await blocking.syncSchedules([{ id: 1, days: EVERY_DAY, startMin: 22 * 60, endMin: 6 * 60, enabled: true }])} lịch theo dõi`,
    ],
    [
      '3 lịch × 6 ngày + 1 phiên',
      async () => {
        const three: ScheduleRow[] = [1, 2, 3].map((id) => ({ id, days: SIX_DAYS, startMin: (6 + id) * 60, endMin: (6 + id) * 60 + 30, enabled: true }));
        const n = await blocking.syncSchedules(three);
        await blocking.startSession(30);
        return `${n} + 1 = ${blocking.activeMonitors().length} lịch theo dõi (tối đa 20)`;
      },
    ],
    ['Xóa mọi lịch', async () => `${await blocking.syncSchedules([])} lịch theo dõi`],
  ];

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + space.lg, paddingBottom: insets.bottom + space.xl }]}>
        <Text accessibilityRole="header" maxFontSizeMultiplier={maxFontScale} style={[type.title, styles.text]}>
          Thử iPhone
        </Text>
        <Text maxFontSizeMultiplier={maxFontScale} style={[type.small, styles.muted]}>
          {status}
        </Text>
        <Text maxFontSizeMultiplier={maxFontScale} style={[type.small, styles.muted]}>
          Đọc được {reads.ok}/{reads.total} lần (cần 19/20, mỗi lần dưới 2 giây)
        </Text>
        <View style={styles.group}>
          {actions.map(([label, action], i) => (
            <Pressable
              key={label}
              accessibilityRole="button"
              onPress={run(label, action)}
              style={({ pressed }) => [styles.row, i > 0 && styles.divider, pressed && styles.pressed]}>
              <Text maxFontSizeMultiplier={maxFontScale} style={[type.row, styles.text]}>
                {label}
              </Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.log}>
          {log.map((line, i) => (
            <Text key={`${i}-${line}`} selectable maxFontSizeMultiplier={maxFontScale} style={[type.small, styles.text]}>
              {line}
            </Text>
          ))}
        </View>
      </ScrollView>
      <blocking.ListPicker
        visible={picking}
        onClose={(summary) => {
          setPicking(false);
          write(`Danh sách: ${summary.apps} ứng dụng, ${summary.categories} nhóm, ${summary.websites} web`);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  content: { paddingHorizontal: space.side, gap: space.md },
  text: { color: color.text },
  muted: { color: color.muted },
  group: { backgroundColor: color.surface, borderColor: color.border, borderWidth: 1, borderRadius: radius.button, overflow: 'hidden' },
  row: { minHeight: size.row, justifyContent: 'center', paddingHorizontal: space.lg },
  divider: { borderTopWidth: 1, borderTopColor: color.border },
  pressed: { opacity: 0.85 },
  log: { backgroundColor: color.banner, borderRadius: radius.button, padding: space.md2, gap: space.xxs, minHeight: 120 },
});
