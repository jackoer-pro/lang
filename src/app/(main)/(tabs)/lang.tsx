// The Lắng tab (APP_FLOW › Screens and › Words on the Lắng and Tiến bộ tabs). Built ahead of Step 8
// with sample numbers and a pretend session: "Lắng lại" starts it and "Chạm giọt nước để mở" ends
// it, with no NFC read and nothing blocked. Step 8 puts the scan sheet and Screen Time behind them.
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/ui/AppText';
import { PrimaryButton, TextButton } from '@/ui/Button';
import { Segmented } from '@/ui/inputs';
import { ListGroup, Row } from '@/ui/List';
import { PondScene } from '@/ui/PondScene';
import { lengthWords } from '@/ui/progress';
import * as sample from '@/ui/sample';
import { color, size, space, type } from '@/ui/tokens';

const LENGTHS = ['Đến khi chạm', '30 phút', '1 giờ', '2 giờ'] as const;
type Length = (typeof LENGTHS)[number];
const MINUTES: Record<Length, number | null> = { 'Đến khi chạm': null, '30 phút': 30, '1 giờ': 60, '2 giờ': 120 };

type Session = { startedAt: number; minutes: number | null };

export default function LangTab() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [length, setLength] = useState<Length>('Đến khi chạm');
  const [session, setSession] = useState<Session | null>(null);
  // The picture's own height, but never more than half the screen, so "Lắng lại" fits on an iPhone SE.
  const sceneHeight = Math.round(Math.min((width * size.pond.height) / size.pond.width, height * 0.5));
  const { apps, webs } = sample.blockList;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.grow}>
      <PondScene height={sceneHeight} topInset={insets.top} blocked={session !== null}>
        <AppText accessibilityRole="header" style={[type.title, styles.title, { top: insets.top + space.lg }]}>
          Lắng
        </AppText>
      </PondScene>
      <View style={styles.content}>
        {session ? (
          <>
            <Clock session={session} onDone={() => setSession(null)} />
            <AppText style={[type.small, styles.muted, styles.center]}>
              Đang chặn {apps} ứng dụng, {webs} web
            </AppText>
            <PrimaryButton big label="Chạm giọt nước để mở" onPress={() => setSession(null)} />
            <TextButton label={`Mở khẩn cấp · còn ${sample.emergencyLeft} lần`} onPress={() => router.push('/khan-cap')} />
          </>
        ) : (
          <>
            <ListGroup>
              {/* Step 8 opens Apple's app picker here. */}
              <Row label="Danh sách chặn" value={`${apps} ứng dụng · ${webs} web`} onPress={() => {}} />
            </ListGroup>
            <Segmented label="Lắng trong bao lâu" options={LENGTHS} value={length} onChange={setLength} />
            <PrimaryButton
              big
              label="Lắng lại"
              onPress={() => setSession({ startedAt: Date.now(), minutes: MINUTES[length] })}
            />
            <AppText style={[type.small, styles.muted, styles.center]}>
              Hôm nay {lengthWords(sample.todayMinutes)} / {lengthWords(sample.goalMinutes)} · Lòng bền {sample.longBen}/21
            </AppText>
          </>
        )}
      </View>
    </ScrollView>
  );
}

/** "Đang lắng" and the time: how long so far, or what's left of a timed session, which ends by itself. */
function Clock({ session, onDone }: { session: Session; onDone: () => void }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    // Whole minutes only, so the screen stays still: no ticking seconds.
    const timer = setInterval(() => setNow(Date.now()), 15_000);
    return () => clearInterval(timer);
  }, []);
  const passed = Math.floor((now - session.startedAt) / 60_000);
  const left = session.minutes === null ? null : Math.max(session.minutes - passed, 0);
  useEffect(() => {
    if (left === 0) onDone();
  }, [left, onDone]);
  const shown = left ?? passed;
  return (
    <View
      accessible
      aria-label={left === null ? `Đang lắng, đã ${lengthWords(passed)}` : `Đang lắng, còn ${lengthWords(left)}`}
      style={styles.clock}>
      <AppText style={[type.label, styles.muted]}>Đang lắng</AppText>
      <AppText style={type.timer}>
        {Math.floor(shown / 60)}:{String(shown % 60).padStart(2, '0')}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  grow: { flexGrow: 1 },
  title: { position: 'absolute', left: space.side },
  content: { paddingHorizontal: space.side, paddingTop: space.xxs, paddingBottom: space.xl, gap: space.lg },
  muted: { color: color.muted },
  center: { textAlign: 'center' },
  clock: { alignItems: 'center', gap: space.xs },
});
