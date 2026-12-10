// The 4 tabs, drawn to the boards: surface bar, top border, 58 tall plus the bottom inset,
// ink + 600 when active, muted + 500 otherwise (FRONTEND_GUIDELINES › Components › Tab bar).
// The (tabs) layout wraps these in expo-router's TabList; the gallery shows them on their own.
import { Pressable, StyleSheet, type PressableProps } from 'react-native';

import { AppText } from './AppText';
import { TabIcon, type TabName } from './TabIcon';
import { color, size, space, type } from './tokens';

export const TABS: { name: TabName; label: string }[] = [
  { name: 'lang', label: 'Lắng' },
  { name: 'tien-bo', label: 'Tiến bộ' },
  { name: 'lich', label: 'Lịch' },
  { name: 'cai-dat', label: 'Cài đặt' },
];

type Props = Omit<PressableProps, 'children' | 'style'> & { name: TabName; label: string; active: boolean };

export function TabItem({ name, label, active, ...rest }: Props) {
  return (
    <Pressable
      {...rest}
      role="tab"
      aria-label={label}
      aria-selected={active}
      style={({ pressed }) => [styles.tab, pressed && styles.pressed]}>
      <TabIcon name={name} active={active} />
      <AppText numberOfLines={1} style={[active ? type.tabActive : type.tab, { color: active ? color.ink : color.muted }]}>
        {label}
      </AppText>
    </Pressable>
  );
}

/** The bar itself; add `height: size.tabBar + insets.bottom` and `paddingBottom: insets.bottom`. */
export const tabBarStyle = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: color.surface,
    borderTopWidth: 1,
    borderTopColor: color.border,
    paddingTop: space.xs,
    paddingHorizontal: space.md,
  },
}).bar;

const styles = StyleSheet.create({
  tab: {
    flex: 1,
    minHeight: size.minTarget,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xxs,
  },
  pressed: { opacity: 0.85 },
});
