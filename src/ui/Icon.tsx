// Small line icons from the boards. Always beside words that say the same, so hidden from VoiceOver.
import { View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

import { color, size } from './tokens';

export type IconName = 'chevron' | 'lock' | 'tick' | 'calendar';

export function Icon({ name, tint = color.muted, px = size.rowIcon }: { name: IconName; tint?: string; px?: number }) {
  return (
    <View aria-hidden testID={name}>
      <Svg width={px} height={px} viewBox="0 0 24 24" fill="none" stroke={tint} strokeWidth={name === 'tick' ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
        {name === 'chevron' && <Path d="M9 5 L16 12 L9 19" />}
        {name === 'lock' && (
          <>
            <Rect x={5} y={10.5} width={14} height={10} rx={2} />
            <Path d="M8 10.5 V7.5 A4 4 0 0 1 16 7.5 V10.5" />
          </>
        )}
        {name === 'tick' && <Path d="M5 12.5 L10 17 L19 7" />}
        {name === 'calendar' && (
          <>
            <Rect x={3.5} y={5} width={17} height={15.5} rx={2.5} />
            <Path d="M3.5 10 H20.5 M8 3 V7 M16 3 V7" />
          </>
        )}
      </Svg>
    </View>
  );
}
