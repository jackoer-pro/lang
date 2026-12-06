// The 4 tab icons, traced from the boards' tab bar (24px line icons, stroke 1.8).
import { View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { color, size } from './tokens';

export type TabName = 'lang' | 'tien-bo' | 'lich' | 'cai-dat';

export function TabIcon({ name, active }: { name: TabName; active: boolean }) {
  const stroke = active ? color.ink : color.muted;
  // Decorative: the tab's own label names it, so the icon is hidden from VoiceOver.
  return (
    <View aria-hidden>
    <Svg
      width={size.tabIcon}
      height={size.tabIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={size.tabIconStroke}
      strokeLinecap="round"
      strokeLinejoin="round">
      {name === 'lang' && <Path d="M12 3 C12 3 6 10 6 14.5 A6 6 0 0 0 18 14.5 C18 10 12 3 12 3 Z" />}
      {name === 'tien-bo' && (
        <>
          <Path d="M4 20 H20" />
          <Path d="M7 16 V11 M12 16 V6 M17 16 V9" />
        </>
      )}
      {name === 'lich' && (
        <>
          <Rect x={3.5} y={5} width={17} height={15.5} rx={2.5} />
          <Path d="M3.5 10 H20.5 M8 3 V7 M16 3 V7" />
        </>
      )}
      {name === 'cai-dat' && (
        <>
          <Path d="M4 7 H20 M4 17 H20" />
          <Circle cx={9} cy={7} r={2.4} fill={color.surface} />
          <Circle cx={15} cy={17} r={2.4} fill={color.surface} />
        </>
      )}
    </Svg>
    </View>
  );
}
