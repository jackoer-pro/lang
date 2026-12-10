// The Tiến bộ tab (APP_FLOW › Screens and › Words on the Lắng and Tiến bộ tabs). Built ahead of
// Step 11 with sample numbers; Step 11 reads them from the store and makes "Chia sẻ" share the image.
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/ui/AppText';
import { PrimaryButton } from '@/ui/Button';
import { Segmented } from '@/ui/inputs';
import { Card } from '@/ui/List';
import { LongBen, WeekChart, lengthWords } from '@/ui/progress';
import * as sample from '@/ui/sample';
import { color, space, type } from '@/ui/tokens';

const VIEWS = ['Tuần', 'Tháng'] as const;

export default function TienBoTab() {
  const insets = useSafeAreaInsets();
  const [view, setView] = useState<(typeof VIEWS)[number]>('Tuần');
  const days = view === 'Tuần' ? sample.week : sample.month;
  const hours = Math.round(days.reduce((sum, d) => sum + d.minutes, 0) / 60);
  const goal = lengthWords(sample.goalMinutes);
  const left = sample.goalMinutes - sample.todayMinutes;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + space.xl }]}>
      <AppText accessibilityRole="header" style={type.title}>
        Tiến bộ
      </AppText>
      <Segmented label="Xem theo" options={VIEWS} value={view} onChange={setView} />

      <Card style={styles.card}>
        <AppText style={[type.label, styles.muted]}>Hôm nay</AppText>
        <AppText style={type.stat}>{lengthWords(sample.todayMinutes)}</AppText>
        <AppText style={[type.small, styles.muted]}>
          {left > 0 ? `Còn ${lengthWords(left)} là đủ ${goal}` : `Đã đủ ${goal}`}
        </AppText>
      </Card>

      <Card style={styles.chartCard}>
        <AppText style={[type.label, styles.muted]}>{days.length} ngày qua</AppText>
        <WeekChart days={days} goalMinutes={sample.goalMinutes} />
      </Card>

      <View style={styles.pair}>
        <Card style={[styles.card, styles.half]}>
          <AppText style={[type.label, styles.muted]}>Đã lắng</AppText>
          <AppText style={type.stat}>{hours} giờ</AppText>
        </Card>
        <Card style={[styles.card, styles.half]}>
          <AppText style={[type.label, styles.muted]}>Chuỗi dài nhất</AppText>
          <AppText style={type.stat}>{sample.longestStreak} ngày</AppText>
        </Card>
      </View>

      <Card style={styles.card}>
        <AppText style={type.section}>Lòng bền {sample.longBen}/21</AppText>
        <LongBen crossed={sample.longBen} />
        <View style={styles.quote}>
          <AppText style={type.quote}>Chỉ sợ lòng không bền.</AppText>
          <AppText style={[type.label, styles.muted]}>Bác Hồ</AppText>
        </View>
      </Card>

      {/* Step 11 makes the 9:16 image and opens the iOS share sheet. */}
      <PrimaryButton label="Chia sẻ" onPress={() => {}} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  content: { paddingHorizontal: space.side, paddingBottom: space.xl, gap: space.lg },
  muted: { color: color.muted },
  card: { gap: space.xs },
  chartCard: { gap: space.md },
  pair: { flexDirection: 'row', gap: space.md },
  half: { flex: 1 },
  quote: { gap: space.xxs },
});
