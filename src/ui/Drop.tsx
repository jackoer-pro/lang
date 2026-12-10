// The Lắng drop on still water, traced from the boards (App-Lang-idle). On a key read the rings
// ripple outwards; with Reduce Motion on they stay still (FRONTEND_GUIDELINES › Accessibility).
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  Ellipse,
  FeGaussianBlur,
  Filter,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Stop,
} from 'react-native-svg';

import { color, size } from './tokens';

const VIEW = '0 0 120 170';
export const BODY = 'M60 6 C60 6 24 50 24 76 A36 36 0 0 0 96 76 C96 50 60 6 60 6 Z';
const d = color.drop;

/** null until iOS has answered. */
export function useReduceMotion(): boolean | null {
  const [reduce, setReduce] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((on) => live && setReduce(on));
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduce);
    return () => {
      live = false;
      sub.remove();
    };
  }, []);
  return reduce;
}

export function Drop({ rippling = false, width = size.drop }: { rippling?: boolean; width?: number }) {
  const height = (width * 170) / 120;
  const reduce = useReduceMotion();
  const [ring] = useState(() => new Animated.Value(0));
  const moving = rippling && reduce === false;

  useEffect(() => {
    ring.setValue(0);
    if (!moving) return;
    const ripple = Animated.loop(
      Animated.timing(ring, { toValue: 1, duration: 1600, easing: Easing.out(Easing.quad), useNativeDriver: Platform.OS !== 'web' }),
    );
    ripple.start();
    return () => ripple.stop();
  }, [moving, ring]);

  const box = { width, height };
  return (
    <View accessible role="img" aria-label="Giọt nước Lắng" style={box}>
      <Svg viewBox={VIEW} {...box} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="dropShade" cx="0.5" cy="0.5" r="0.5">
            <Stop offset="0" stopColor={d.deep} stopOpacity={0.32} />
            <Stop offset="1" stopColor={d.deep} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Ellipse cx={60} cy={134} rx={22} ry={3.4} fill="url(#dropShade)" />
      </Svg>
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          styles.rings,
          moving && {
            opacity: ring.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
            transform: [{ scale: ring.interpolate({ inputRange: [0, 1], outputRange: [1, 1.5] }) }],
          },
        ]}>
        <Svg viewBox={VIEW} {...box}>
          <Ellipse cx={60} cy={132} rx={22} ry={3.6} fill="none" stroke={d.mid} strokeWidth={1.4} opacity={0.5} />
          <Ellipse cx={60} cy={134} rx={35} ry={6} fill="none" stroke={d.mid} strokeWidth={1.25} opacity={0.42} />
          <Ellipse cx={60} cy={136} rx={48} ry={8.4} fill="none" stroke={d.mid} strokeWidth={1.1} opacity={0.34} />
        </Svg>
      </Animated.View>
      <Svg viewBox={VIEW} {...box} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="dropBody" cx="0.44" cy="0.64" r="0.64">
            <Stop offset="0" stopColor={d.glow} />
            <Stop offset="0.5" stopColor={d.pale} />
            <Stop offset="0.82" stopColor={d.stone} />
            <Stop offset="1" stopColor={d.edge} />
          </RadialGradient>
          <LinearGradient id="dropStill" gradientUnits="userSpaceOnUse" x1="6" y1="0" x2="44" y2="0">
            <Stop offset="0" stopColor={d.mid} stopOpacity={0} />
            <Stop offset="1" stopColor={d.mid} stopOpacity={0.34} />
          </LinearGradient>
          <Filter id="dropSoft" x="-20%" y="-20%" width="140%" height="140%">
            <FeGaussianBlur stdDeviation={1.6} />
          </Filter>
          <Filter id="dropGleam" x="-20%" y="-20%" width="140%" height="140%">
            <FeGaussianBlur stdDeviation={0.7} />
          </Filter>
          <ClipPath id="dropClip">
            <Path d={BODY} />
          </ClipPath>
        </Defs>
        <Path d={STILL_WATER} fill="none" stroke="url(#dropStill)" strokeWidth={1.15} strokeLinecap="round" strokeLinejoin="round" />
        <Path d={BODY} fill="url(#dropBody)" />
        <G clipPath="url(#dropClip)">
          <Path d="M84 40 C95 58 99 70 98 80 A38 38 0 0 1 64 116" fill="none" stroke={d.shade} strokeWidth={7} opacity={0.2} filter="url(#dropSoft)" />
          <Path d="M38 96 Q60 116 82 96" fill="none" stroke={d.light} strokeWidth={4.5} opacity={0.75} filter="url(#dropSoft)" />
        </G>
        <Path d={BODY} fill="none" stroke={d.outline} strokeWidth={1.1} opacity={0.55} />
        <Ellipse cx={45} cy={60} rx={5} ry={11} transform="rotate(24 45 60)" fill={d.light} opacity={0.95} filter="url(#dropGleam)" />
        <Circle cx={41} cy={80} r={2.2} fill={d.light} opacity={0.85} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  // The rings' centre in the 120 × 170 drawing: (60, 134).
  rings: { transformOrigin: '50% 78.8%' },
});

// The curl of still water behind the drop, as drawn on the board.
const STILL_WATER = 'M108.00 136.00 L108.63 136.49 L109.22 137.02 L109.76 137.58 L110.25 138.18 L110.69 138.81 L111.09 139.47 L111.43 140.15 L111.73 140.86 L111.99 141.59 L112.19 142.34 L112.34 143.11 L112.45 143.89 L112.50 144.69 L112.51 145.49 L112.47 146.31 L112.38 147.12 L112.23 147.95 L112.04 148.77 L111.80 149.59 L111.51 150.40 L111.16 151.21 L110.77 152.01 L110.32 152.80 L109.83 153.58 L109.28 154.34 L108.68 155.08 L108.03 155.80 L107.33 156.49 L106.58 157.17 L105.77 157.81 L104.91 158.42 L104.00 159.00 L103.04 159.37 L102.06 159.74 L101.03 160.10 L99.97 160.45 L98.88 160.79 L97.76 161.13 L96.60 161.46 L95.41 161.78 L94.18 162.09 L92.93 162.40 L91.64 162.69 L90.32 162.97 L88.98 163.25 L87.60 163.51 L86.19 163.76 L84.75 164.00 L83.28 164.23 L81.79 164.44 L80.26 164.65 L78.71 164.84 L77.13 165.02 L75.52 165.18 L73.88 165.33 L72.22 165.47 L70.53 165.59 L68.81 165.70 L67.07 165.79 L65.31 165.86 L63.52 165.92 L61.70 165.97 L59.86 165.99 L58.00 166.00 L56.47 166.00 L54.94 166.00 L53.41 166.00 L51.88 166.00 L50.35 166.00 L48.82 166.00 L47.29 166.00 L45.76 166.00 L44.24 166.00 L42.71 166.00 L41.18 166.00 L39.65 166.00 L38.12 166.00 L36.59 166.00 L35.06 166.00 L33.53 166.00 L32.00 166.00 L30.47 166.00 L28.94 166.00 L27.41 166.00 L25.88 166.00 L24.35 166.00 L22.82 166.00 L21.29 166.00 L19.76 166.00 L18.24 166.00 L16.71 166.00 L15.18 166.00 L13.65 166.00 L12.12 166.00 L10.59 166.00 L9.06 166.00 L7.53 166.00 L6.00 166.00 M106.29 138.22 L106.84 138.64 L107.27 139.03 L107.66 139.44 L108.02 139.87 L108.35 140.34 L108.64 140.82 L108.90 141.33 L109.12 141.86 L109.31 142.41 L109.46 142.98 L109.58 143.57 L109.66 144.18 L109.71 144.80 L109.71 145.43 L109.68 146.08 L109.60 146.73 L109.49 147.39 L109.33 148.05 L109.14 148.72 L108.90 149.38 L108.62 150.05 L108.29 150.71 L107.92 151.36 L107.51 152.00 L107.06 152.64 L106.55 153.26 L106.01 153.86 L105.41 154.45 L104.77 155.02 L104.08 155.57 L103.35 156.10 L102.73 156.51 L102.05 156.75 L101.11 157.10 L100.13 157.45 L99.11 157.79 L98.06 158.12 L96.97 158.44 L95.85 158.76 L94.70 159.07 L93.51 159.38 L92.29 159.67 L91.04 159.96 L89.75 160.23 L88.44 160.50 L87.09 160.75 L85.71 161.00 L84.30 161.24 L82.87 161.46 L81.40 161.67 L79.90 161.87 L78.38 162.06 L76.83 162.23 L75.25 162.40 L73.64 162.54 L72.00 162.68 L70.34 162.80 L68.66 162.90 L66.94 162.99 L65.20 163.07 L63.44 163.12 L61.65 163.17 L59.84 163.19 L57.99 163.20 L56.47 163.20 L54.94 163.20 L53.41 163.20 L51.88 163.20 L50.35 163.20 L48.82 163.20 L47.29 163.20 L45.76 163.20 L44.24 163.20 L42.71 163.20 L41.18 163.20 L39.65 163.20 L38.12 163.20 L36.59 163.20 L35.06 163.20 L33.53 163.20 L32.00 163.20 L30.47 163.20 L28.94 163.20 L27.41 163.20 L25.88 163.20 L24.35 163.20 L22.82 163.20 L21.29 163.20 L19.76 163.20 L18.24 163.20 L16.71 163.20 L15.18 163.20 L13.65 163.20 L12.12 163.20 L10.59 163.20 L9.06 163.20 L7.53 163.20 L6.00 163.20 M104.58 140.43 L105.05 140.79 L105.32 141.03 L105.57 141.29 L105.79 141.57 L106.00 141.86 L106.19 142.18 L106.36 142.51 L106.50 142.86 L106.63 143.23 L106.74 143.62 L106.82 144.03 L106.88 144.46 L106.91 144.91 L106.91 145.37 L106.89 145.84 L106.83 146.33 L106.75 146.83 L106.63 147.34 L106.48 147.85 L106.29 148.36 L106.07 148.88 L105.82 149.40 L105.52 149.92 L105.20 150.43 L104.83 150.94 L104.43 151.44 L103.98 151.93 L103.50 152.41 L102.97 152.88 L102.40 153.34 L101.78 153.78 L101.46 154.01 L101.06 154.14 L100.16 154.47 L99.22 154.80 L98.25 155.12 L97.23 155.44 L96.19 155.76 L95.10 156.06 L93.99 156.36 L92.83 156.66 L91.65 156.94 L90.43 157.22 L89.18 157.49 L87.90 157.75 L86.58 158.00 L85.24 158.24 L83.86 158.47 L82.45 158.69 L81.01 158.90 L79.55 159.09 L78.05 159.28 L76.53 159.45 L74.98 159.61 L73.40 159.75 L71.79 159.89 L70.16 160.00 L68.50 160.11 L66.81 160.19 L65.10 160.27 L63.36 160.32 L61.60 160.37 L59.81 160.39 L57.99 160.40 L56.47 160.40 L54.94 160.40 L53.41 160.40 L51.88 160.40 L50.35 160.40 L48.82 160.40 L47.29 160.40 L45.76 160.40 L44.24 160.40 L42.71 160.40 L41.18 160.40 L39.65 160.40 L38.12 160.40 L36.59 160.40 L35.06 160.40 L33.53 160.40 L32.00 160.40 L30.47 160.40 L28.94 160.40 L27.41 160.40 L25.88 160.40 L24.35 160.40 L22.82 160.40 L21.29 160.40 L19.76 160.40 L18.24 160.40 L16.71 160.40 L15.18 160.40 L13.65 160.40 L12.12 160.40 L10.59 160.40 L9.06 160.40 L7.53 160.40 L6.00 160.40 M102.86 142.65 L103.25 142.94 L103.37 143.04 L103.47 143.15 L103.57 143.27 L103.65 143.39 L103.74 143.53 L103.82 143.69 L103.89 143.86 L103.95 144.05 L104.01 144.26 L104.06 144.49 L104.09 144.75 L104.11 145.02 L104.11 145.31 L104.10 145.61 L104.06 145.94 L104.00 146.27 L103.92 146.62 L103.81 146.98 L103.68 147.34 L103.53 147.72 L103.34 148.09 L103.13 148.47 L102.88 148.86 L102.61 149.24 L102.30 149.62 L101.96 150.00 L101.58 150.37 L101.17 150.74 L100.71 151.10 L100.22 151.45 L100.18 151.52 L100.07 151.52 L99.21 151.83 L98.32 152.15 L97.38 152.46 L96.41 152.77 L95.40 153.07 L94.36 153.36 L93.28 153.66 L92.16 153.94 L91.01 154.22 L89.83 154.49 L88.61 154.75 L87.36 155.00 L86.07 155.25 L84.76 155.48 L83.41 155.71 L82.04 155.92 L80.63 156.12 L79.19 156.32 L77.72 156.50 L76.23 156.67 L74.71 156.82 L73.15 156.96 L71.57 157.09 L69.97 157.21 L68.34 157.31 L66.68 157.40 L64.99 157.47 L63.28 157.53 L61.54 157.57 L59.78 157.59 L57.98 157.60 L56.47 157.60 L54.94 157.60 L53.41 157.60 L51.88 157.60 L50.35 157.60 L48.82 157.60 L47.29 157.60 L45.76 157.60 L44.24 157.60 L42.71 157.60 L41.18 157.60 L39.65 157.60 L38.12 157.60 L36.59 157.60 L35.06 157.60 L33.53 157.60 L32.00 157.60 L30.47 157.60 L28.94 157.60 L27.41 157.60 L25.88 157.60 L24.35 157.60 L22.82 157.60 L21.29 157.60 L19.76 157.60 L18.24 157.60 L16.71 157.60 L15.18 157.60 L13.65 157.60 L12.12 157.60 L10.59 157.60 L9.06 157.60 L7.53 157.60 L6.00 157.60';
