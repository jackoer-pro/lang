// The Lắng tab's dawn pond (FRONTEND_GUIDELINES › Components): a painted picture under the status
// bar, the corner of a Huế roof, and the drop hanging from it. When a session starts the drop falls
// and three rings spread; while blocked a small new bead waits at the eave; when it ends the bead
// fills out. With Reduce Motion the drop only fades. The picture is decorative: the words below it
// say the state, so VoiceOver skips it. Nothing moves while idle.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, Easing, Image, Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Defs, Ellipse, Path, RadialGradient, Stop } from 'react-native-svg';

import { BODY, useReduceMotion } from './Drop';
import { color, size } from './tokens';

const POND = require('../../assets/pond.jpg');
const native = Platform.OS !== 'web';
const d = color.drop;
/** The bead's size while a session runs, against the full drop. */
const BEAD = 0.4;
/** The roof edge's drip line, below the status bar; GAP keeps it clear of the Dynamic Island. */
const DRIP = 14;
const GAP = 6;

type Props = {
  /** The scene's height; the picture is cropped from the sky down. */
  height: number;
  topInset: number;
  blocked: boolean;
  /** Drawn over the sky: the title. */
  children?: ReactNode;
};

export function PondScene({ height, topInset, blocked, children }: Props) {
  const { width } = useWindowDimensions();
  const k = width / size.pond.width;
  const reduce = useReduceMotion();
  const dropW = size.hangingDrop;
  const dropH = (dropW * 170) / 120;
  const dropX = size.pond.landX * k;
  const top = topInset + GAP + DRIP - 4;
  const land = height - size.pond.landFromBottom * k;

  const [hang] = useState(() => new Animated.Value(blocked ? BEAD : 1));
  const [fade] = useState(() => new Animated.Value(1));
  // At rest the falling drop has landed and the rings have faded: both are drawn, but invisible.
  const [fall] = useState(() => new Animated.Value(1));
  const [ring] = useState(() => new Animated.Value(1));
  const was = useRef(blocked);

  useEffect(() => {
    if (was.current === blocked) return;
    was.current = blocked;
    const to = blocked ? BEAD : 1;
    // Until iOS answers, assume Reduce Motion is on: a fade never hurts.
    if (reduce !== false) {
      Animated.timing(fade, { toValue: 0, duration: 250, useNativeDriver: native }).start(() => {
        hang.setValue(to);
        Animated.timing(fade, { toValue: 1, duration: 250, useNativeDriver: native }).start();
      });
      return;
    }
    if (!blocked) {
      Animated.timing(hang, { toValue: 1, duration: 700, easing: Easing.out(Easing.quad), useNativeDriver: native }).start();
      return;
    }
    hang.setValue(0);
    fall.setValue(0);
    ring.setValue(0);
    Animated.sequence([
      Animated.timing(fall, { toValue: 1, duration: 520, easing: Easing.in(Easing.quad), useNativeDriver: native }),
      Animated.parallel([
        Animated.timing(ring, { toValue: 1, duration: 1600, easing: Easing.out(Easing.quad), useNativeDriver: native }),
        Animated.timing(hang, { toValue: BEAD, duration: 900, delay: 700, easing: Easing.out(Easing.quad), useNativeDriver: native }),
      ]),
    ]).start();
  }, [blocked, reduce, fade, fall, hang, ring]);

  const dropBox = { left: dropX - dropW / 2, top, width: dropW, height: dropH };
  return (
    <View style={[styles.scene, { height }]}>
      <Image
        source={POND}
        aria-hidden
        accessibilityIgnoresInvertColors
        style={{ position: 'absolute', left: 0, bottom: 0, width, height: size.pond.height * k }}
      />
      <Eave width={width} top={topInset + GAP} dropX={dropX} />
      <Animated.View
        aria-hidden
        testID="drop-hanging"
        style={[styles.at, dropBox, styles.fromTip, { opacity: fade, transform: [{ scale: hang }] }]}>
        <DropBody width={dropW} height={dropH} />
      </Animated.View>
      <Animated.View
        aria-hidden
        testID="drop-falling"
        style={[
          styles.at,
          dropBox,
          {
            opacity: fall.interpolate({ inputRange: [0, 0.96, 1], outputRange: [1, 1, 0] }),
            transform: [{ translateY: fall.interpolate({ inputRange: [0, 1], outputRange: [0, land - top - dropH * 0.85] }) }],
          },
        ]}>
        <DropBody width={dropW} height={dropH} />
      </Animated.View>
      {[0, 1, 2].map((i) => (
        <Ring key={i} progress={ring} index={i} x={dropX} y={land} k={k} />
      ))}
      {children}
    </View>
  );
}

/** One ring: starts small at the landing point, spreads and fades; each one a little after the last. */
function Ring({ progress, index, x, y, k }: { progress: Animated.Value; index: number; x: number; y: number; k: number }) {
  const w = 150 * k;
  const h = w * 0.3;
  const p = progress.interpolate({ inputRange: [index * 0.16, index * 0.16 + 0.68], outputRange: [0, 1], extrapolate: 'clamp' });
  return (
    <Animated.View
      aria-hidden
      style={[
        styles.at,
        { left: x - w / 2, top: y - h / 2, width: w, height: h },
        {
          opacity: p.interpolate({ inputRange: [0, 0.08, 1], outputRange: [0, 0.9, 0] }),
          transform: [{ scale: p.interpolate({ inputRange: [0, 1], outputRange: [0.08, 1] }) }],
        },
      ]}>
      <Svg viewBox="0 0 100 30" width={w} height={h}>
        <Ellipse cx={50} cy={15.6} rx={48} ry={13.4} fill="none" stroke={d.ringLit} strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
        <Ellipse cx={50} cy={15} rx={48} ry={13.4} fill="none" stroke={d.ring} strokeWidth={1.1} opacity={0.55} vectorEffect="non-scaling-stroke" />
      </Svg>
    </Animated.View>
  );
}

/** The small drop: the big drop's shape and light, without its water. */
function DropBody({ width, height }: { width: number; height: number }) {
  return (
    <Svg viewBox="0 0 120 170" width={width} height={height}>
      <Defs>
        <RadialGradient id="hangBody" cx="0.44" cy="0.64" r="0.64">
          <Stop offset="0" stopColor={d.glow} stopOpacity={0.95} />
          <Stop offset="0.55" stopColor={d.pale} stopOpacity={0.9} />
          <Stop offset="0.85" stopColor={d.stone} />
          <Stop offset="1" stopColor={d.edge} />
        </RadialGradient>
      </Defs>
      <Path d={BODY} fill="url(#hangBody)" />
      <Path d={BODY} fill="none" stroke={d.outline} strokeWidth={4} opacity={0.5} />
      <Ellipse cx={46} cy={62} rx={7} ry={14} transform="rotate(24 46 62)" fill={d.light} opacity={0.9} />
      <Circle cx={42} cy={84} r={4} fill={d.light} opacity={0.8} />
    </Svg>
  );
}

/**
 * The corner of a Huế roof: its edge comes in from the right under the status bar and turns up at
 * the tip. Round tile ends hang along it; one of them is where the drop gathers.
 */
function Eave({ width, top, dropX }: { width: number; top: number; dropX: number }) {
  const tip = width * 0.5;
  const tiles: number[] = [];
  for (let x = dropX; x < width + 8; x += 17) tiles.push(x);
  for (let x = dropX - 17; x > tip + 12; x -= 17) tiles.push(x);
  // Drawn 4 lower than `top` so the upturned tip stays inside the drawing.
  const y = (n: number) => n + 4;
  const edge = `M${width} ${y(6)} L${tip + 14} ${y(6)} Q${tip} ${y(6)} ${tip - 22} ${y(-4)} L${tip - 24} ${y(0)} Q${tip - 2} ${y(DRIP)} ${tip + 16} ${y(DRIP)} L${width} ${y(DRIP)} Z`;
  return (
    <Svg aria-hidden width={width} height={y(DRIP + 6)} style={[styles.at, { left: 0, top: top - 4 }]}>
      <Path d={edge} fill={color.ink} />
      {tiles.map((x) => (
        <Circle key={x} cx={x} cy={y(DRIP)} r={3.2} fill={color.ink} />
      ))}
    </Svg>
  );
}

const styles = StyleSheet.create({
  scene: { overflow: 'hidden', backgroundColor: color.bg },
  at: { position: 'absolute' },
  // The drop hangs from its tip, so it grows and shrinks from there.
  fromTip: { transformOrigin: '50% 0%' },
});
