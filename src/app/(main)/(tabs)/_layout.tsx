// The 4 tabs. The bar and its buttons are src/ui/TabBar.tsx, the same ones the gallery shows.
import { TabList, TabSlot, Tabs, TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TABS, TabItem, tabBarStyle } from '@/ui/TabBar';
import type { TabName } from '@/ui/TabIcon';
import { color, size } from '@/ui/tokens';

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs style={styles.root}>
      <TabSlot style={styles.slot} />
      <TabList
        role="tablist"
        aria-label="Các tab"
        style={[tabBarStyle, { height: size.tabBar + insets.bottom, paddingBottom: insets.bottom }]}>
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
function TabButton({ isFocused, ref, ...props }: TabTriggerSlotProps & { name: TabName; label: string }) {
  return <TabItem {...props} active={Boolean(isFocused)} />;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bg },
  // expo-router's slot never shrinks (flexShrink 0), so a long screen pushed the tab bar off on web.
  slot: { flexShrink: 1, flexBasis: 0, minHeight: 0 },
});
