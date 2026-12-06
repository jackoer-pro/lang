// The 4 tabs, drawn to the boards: surface bar, top border, 58 tall plus the bottom inset,
// ink + 600 when active, muted + 500 otherwise (FRONTEND_GUIDELINES › Components › Tab bar).
import { TabList, TabSlot, Tabs, TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TabIcon, type TabName } from '@/ui/TabIcon';
import { color, maxFontScale, size, space, type } from '@/ui/tokens';

const TABS: { name: TabName; label: string }[] = [
  { name: 'lang', label: 'Lắng' },
  { name: 'tien-bo', label: 'Tiến bộ' },
  { name: 'lich', label: 'Lịch' },
  { name: 'cai-dat', label: 'Cài đặt' },
];

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs style={styles.root}>
      <TabSlot />
      <TabList
        role="tablist"
        aria-label="Các tab"
        style={[styles.bar, { height: size.tabBar + insets.bottom, paddingBottom: insets.bottom }]}>
        {TABS.map((tab) => (
          <TabTrigger key={tab.name} name={tab.name} href={`/${tab.name}`} asChild>
            <TabButton name={tab.name} label={tab.label} />
          </TabTrigger>
        ))}
      </TabList>
    </Tabs>
  );
}

// `ref` is dropped: expo-router types it for the View component, which no longer matches
// Pressable's element ref in React Native 0.88. Navigation doesn't need it.
function TabButton({ name, label, isFocused, ref, ...props }: TabTriggerSlotProps & { name: TabName; label: string }) {
  const active = Boolean(isFocused);
  return (
    <Pressable
      {...props}
      role="tab"
      aria-label={label}
      aria-selected={active}
      style={({ pressed }) => [styles.tab, pressed && styles.pressed]}>
      <TabIcon name={name} active={active} />
      <Text
        maxFontSizeMultiplier={maxFontScale}
        numberOfLines={1}
        style={[active ? type.tabActive : type.tab, { color: active ? color.ink : color.muted }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bg },
  bar: {
    flexDirection: 'row',
    backgroundColor: color.surface,
    borderTopWidth: 1,
    borderTopColor: color.border,
    paddingTop: space.xs,
    paddingHorizontal: space.md,
  },
  tab: {
    flex: 1,
    minHeight: size.minTarget,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xxs,
  },
  pressed: { opacity: 0.85 },
});
