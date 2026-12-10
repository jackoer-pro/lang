// Development only (APP_FLOW › Screens): every component and state in FRONTEND_GUIDELINES, for
// web-preview screenshots. Release builds redirect away, so the route is unreachable there.
// Words are the boards' and APP_FLOW's; names and states are in English, as in the guidelines.
import { Redirect } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/ui/AppText';
import { PrimaryButton, TextButton } from '@/ui/Button';
import { CodeBoxes } from '@/ui/CodeBoxes';
import { Drop } from '@/ui/Drop';
import { Segmented, TextField, Toggle } from '@/ui/inputs';
import { Banner, Card, ListGroup, Row } from '@/ui/List';
import { PondScene } from '@/ui/PondScene';
import { LongBen, WeekChart } from '@/ui/progress';
import * as sample from '@/ui/sample';
import { StepDots } from '@/ui/StepDots';
import { TABS, TabItem, tabBarStyle } from '@/ui/TabBar';
import { color, size, space, type } from '@/ui/tokens';

const LENGTHS = ['Đến khi chạm', '30 phút', '1 giờ', '2 giờ'] as const;

export default function Gallery() {
  const insets = useSafeAreaInsets();
  const [length, setLength] = useState<(typeof LENGTHS)[number]>('Đến khi chạm');
  const [on, setOn] = useState(true);
  const [name, setName] = useState('Giờ học');
  const [digits, setDigits] = useState('12');
  const [blocked, setBlocked] = useState(false);
  if (!__DEV__) return <Redirect href="/lang" />;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + space.xl }]}>
      <AppText accessibilityRole="header" style={type.title}>
        Thư viện
      </AppText>

      <Section name="Primary button">
        <State name="default · pressed (press it)">
          <PrimaryButton label="Ghép giọt nước" onPress={() => {}} />
        </State>
        <State name="big">
          <PrimaryButton label="Lắng lại" big onPress={() => {}} />
        </State>
        <State name="disabled, with its reason">
          <PrimaryButton label="Lắng lại" big disabled reason="Chọn ứng dụng trước" />
        </State>
        <State name="waiting: the iOS scan sheet covers it, so it looks like default" />
      </Section>

      <Section name="Text button">
        <State name="default · pressed">
          <TextButton label="Để sau" onPress={() => {}} />
        </State>
        <State name="disabled">
          <TextButton label="Mở khẩn cấp · còn 0 lần" disabled />
        </State>
      </Section>

      <Section name="List group + row">
        <State name="default · pressed · read-only">
          <ListGroup title="Chìa và mã của bố mẹ">
            <Row label="Giọt nước" value="Đã ghép" onPress={() => {}} />
            <Row label="Mục tiêu mỗi ngày" value="2 giờ" readOnly="Cần chìa hoặc mã bố mẹ" onPress={() => {}} />
            <Row label="Danh sách chặn" value="6 ứng dụng · 2 web" readOnly="Chỉ sửa được khi không đang lắng" />
          </ListGroup>
        </State>
      </Section>

      <Section name="Card">
        <Card>
          <AppText style={[type.label, styles.muted]}>Tổng đã lắng</AppText>
          <AppText style={type.stat}>42 giờ</AppText>
        </Card>
      </Section>

      <Section name="Banner">
        <State name="info">
          <Banner icon="calendar">Tiếp theo: Giờ học, 19:00 hôm nay</Banner>
        </State>
        <State name="warning">
          <Banner icon="lock">Chỉ sửa được khi không đang lắng</Banner>
        </State>
      </Section>

      <Section name="Segmented control">
        <State name="selected · unselected (press one)">
          <Segmented label="Lắng trong bao lâu" options={LENGTHS} value={length} onChange={setLength} />
        </State>
        <State name="disabled during a block">
          <Segmented label="Lắng trong bao lâu" options={LENGTHS} value="30 phút" onChange={() => {}} disabled />
        </State>
      </Section>

      <Section name="Switch">
        <State name="on · off (press it) · disabled">
          <View style={styles.row}>
            <Toggle label="Bật lịch Giờ học" value={on} onValueChange={setOn} />
            <Toggle label="Bật lịch Đi ngủ" value={false} onValueChange={() => {}} />
            <Toggle label="Bật lịch Cuối tuần" value onValueChange={() => {}} disabled />
          </View>
        </State>
      </Section>

      <Section name="Text input">
        <State name="default · focused (tap it)">
          <TextField label="Tên lịch" value={name} onChangeText={setName} />
        </State>
        <State name="error">
          <TextField label="Tên lịch" value="" onChangeText={() => {}} error="Đặt tên cho lịch" />
        </State>
      </Section>

      <Section name="Code boxes">
        <State name="empty">
          <CodeBoxes label="Mã bố mẹ cho Lắng" digits="" status="typing" onChangeDigits={() => {}} />
        </State>
        <State name="typing (tap it)">
          <CodeBoxes label="Mã bố mẹ cho Lắng" digits={digits} status="typing" onChangeDigits={setDigits} />
        </State>
        <State name="done">
          <CodeBoxes label="Mã bố mẹ cho Lắng" digits="1234" status="done" onChangeDigits={() => {}} />
        </State>
        <State name="wrong">
          <CodeBoxes label="Mã bố mẹ" digits="" status="wrong" message="Sai mã. Còn 4 lần thử" onChangeDigits={() => {}} />
        </State>
        <State name="switched off after 5 wrong">
          <CodeBoxes
            label="Mã bố mẹ"
            digits=""
            status="off"
            message="Sai 5 lần nên mã đã khóa. Bố mẹ chạm giọt nước để mở lại."
            onChangeDigits={() => {}}
          />
        </State>
      </Section>

      <Section name="Tab bar">
        <State name="active · inactive">
          <View style={[tabBarStyle, styles.bar]}>
            {TABS.map((tab, i) => (
              <TabItem key={tab.name} name={tab.name} label={tab.label} active={i === 0} />
            ))}
          </View>
        </State>
      </Section>

      <Section name="Step dots">
        <State name="current · done · to do">
          <StepDots current={3} total={5} />
        </State>
      </Section>

      <Section name="Drop and ripple">
        <State name="still · ripple (stops with Reduce Motion); the big drop on Setup 3">
          <View style={styles.row}>
            <Drop width={120} />
            <Drop width={120} rippling />
          </View>
        </State>
      </Section>

      <Section name="Dawn pond scene">
        <State name="idle · a session starts (press it: the drop falls) · blocked · it ends">
          <View style={styles.bleed}>
            <PondScene height={300} topInset={space.lg} blocked={blocked} />
          </View>
          <PrimaryButton
            big
            label={blocked ? 'Chạm giọt nước để mở' : 'Lắng lại'}
            onPress={() => setBlocked((b) => !b)}
          />
        </State>
      </Section>

      <Section name="7-day chart">
        <State name="a week · a month">
          <Card>
            <WeekChart days={sample.week} goalMinutes={sample.goalMinutes} />
          </Card>
          <Card>
            <WeekChart days={sample.month} goalMinutes={sample.goalMinutes} />
          </Card>
        </State>
      </Section>

      <Section name="Lòng bền stepping stones">
        <Card>
          <LongBen crossed={5} />
        </Card>
      </Section>
    </ScrollView>
  );
}

function Section({ name, children }: { name: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <AppText accessibilityRole="header" style={type.section}>
        {name}
      </AppText>
      {children}
    </View>
  );
}

function State({ name, children }: { name: string; children?: ReactNode }) {
  return (
    <View style={styles.state}>
      <AppText style={[type.label, styles.muted]}>{name}</AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  content: { paddingHorizontal: space.side, paddingBottom: space.xxl, gap: space.xxl },
  section: { gap: space.md2 },
  state: { gap: space.sm },
  muted: { color: color.muted },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  bar: { height: size.tabBar, marginHorizontal: -space.side },
  bleed: { marginHorizontal: -space.side },
});
