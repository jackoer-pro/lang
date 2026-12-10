// Setup's step dots: done and current in `ink` (current is wide), the rest in `border`.
import { StyleSheet, View } from 'react-native';

import { color, radius, size, space } from './tokens';

export function StepDots({ current, total }: { current: number; total: number }) {
  return (
    <View accessible role="img" aria-label={`Bước ${current} trên ${total}`} style={styles.row}>
      {Array.from({ length: total }, (_, i) => {
        const step = i + 1;
        const state = step < current ? 'done' : step === current ? 'current' : 'todo';
        return <View key={step} testID={`dot-${state}`} style={[styles.dot, styles[state]]} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space.xs },
  dot: { width: size.stepDot, height: size.stepDot, borderRadius: radius.pill },
  done: { backgroundColor: color.ink },
  current: { width: size.stepDotCurrent, backgroundColor: color.ink },
  todo: { backgroundColor: color.border },
});
