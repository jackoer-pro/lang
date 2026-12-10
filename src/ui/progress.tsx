// Tiến bộ's drawings: the chart, drawn as a window (thin bars between two rails), and the 21 Lòng bền
// stepping stones. Each is one image for VoiceOver, with a sentence that says what the picture shows
// (FRONTEND_GUIDELINES › Accessibility).
import { StyleSheet, View } from 'react-native';
import Svg, { Line } from 'react-native-svg';

import { AppText } from './AppText';
import { color, size, space, type } from './tokens';

/** "1g12": only in the chart. */
export function chartTime(minutes: number): string {
  return `${Math.floor(minutes / 60)}g${String(minutes % 60).padStart(2, '0')}`;
}

/** "2 giờ", "30 phút", "1 giờ 12 phút". */
export function lengthWords(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} phút`;
  return m === 0 ? `${h} giờ` : `${h} giờ ${m} phút`;
}

type Day = { day: string; minutes: number };

/**
 * The last 7 (or 30) days, today last. The scale fits the longest day, but never less than 1.5× the
 * goal. A week names every day; a month names only its first day and today.
 */
export function WeekChart({ days, goalMinutes }: { days: Day[]; goalMinutes: number }) {
  const top = Math.max(goalMinutes * 1.5, ...days.map((d) => d.minutes));
  const px = (minutes: number) => Math.round((Math.min(minutes, top) / top) * size.chart.height);
  const met = days.filter((d) => d.minutes >= goalMinutes).length;
  const today = days.length - 1;
  const month = days.length > 7;
  const dayName = (d: Day, i: number) => (
    <AppText key={i} style={i === today ? type.tabActive : [type.tab, { color: color.muted }]}>
      {d.day}
    </AppText>
  );
  return (
    <View
      accessible
      role="img"
      aria-label={`${days.length} ngày qua: ${met} ngày đạt mục tiêu ${lengthWords(goalMinutes)}`}
      style={styles.chart}>
      <View style={[styles.cells, styles.gutter, month && styles.monthCells]}>
        {month ? (
          <AppText style={[type.tab, styles.value, styles.end]}>{chartTime(days[today]!.minutes)}</AppText>
        ) : (
          days.map((d, i) => (
            <AppText key={i} style={[type.tab, styles.cell, styles.value]}>
              {i === today ? chartTime(d.minutes) : ' '}
            </AppText>
          ))
        )}
      </View>
      <View style={styles.window}>
        <View style={[styles.cells, styles.area, month && styles.monthCells]}>
          {days.map((d, i) => (
            <View key={i} style={[styles.cell, styles.slot]}>
              <View style={[styles.track, { width: month ? size.chart.monthBar : size.chart.bar }]}>
                <View
                  testID={`bar-${d.day || i}`}
                  style={{
                    width: month ? size.chart.monthBar : size.chart.bar,
                    height: Math.max(px(d.minutes), 2),
                    borderRadius: size.chart.bar / 2,
                    backgroundColor: i === today ? color.ink : color.bar,
                  }}
                />
              </View>
            </View>
          ))}
        </View>
        {/* The goal is a dashed line with its length in the right-hand gutter. It carries meaning, so it is `ink`. */}
        <View pointerEvents="none" style={[styles.goal, { bottom: px(goalMinutes) - 1 }]}>
          <Svg aria-hidden height={2} style={styles.goalLine}>
            <Line x1="0" y1="1" x2="100%" y2="1" stroke={color.ink} strokeWidth={1.5} strokeDasharray="4 3" opacity={0.75} />
          </Svg>
          <AppText style={[type.tab, styles.goalLabel]}>{lengthWords(goalMinutes)}</AppText>
        </View>
      </View>
      <View style={[styles.cells, styles.gutter, month && styles.ends]}>
        {month
          ? [dayName(days[0]!, 0), dayName(days[today]!, today)]
          : days.map((d, i) => (
              <View key={i} style={styles.cell}>
                {dayName(d, i)}
              </View>
            ))}
      </View>
    </View>
  );
}

const STONES = 21;
const MILESTONES = new Set([7, 14, 21]);

/** Lòng bền: 21 stepping stones on a gentle path; `crossed` of them crossed. 7, 14 and 21 are bigger. */
export function LongBen({ crossed }: { crossed: number }) {
  return (
    <View accessible role="img" aria-label={`${Math.min(crossed, STONES)} trên ${STONES} ngày`} style={styles.path}>
      {Array.from({ length: STONES }, (_, i) => {
        const n = i + 1;
        const on = n <= crossed;
        const big = MILESTONES.has(n);
        const w = big ? size.stone.milestone : size.stone.width;
        const h = Math.round((w * size.stone.height) / size.stone.width);
        // A slow S across the card, as stones lie in a pond.
        const rise = Math.round(Math.sin((i / (STONES - 1)) * Math.PI * 2) * 9);
        return (
          <View
            key={n}
            testID={on ? 'stone-crossed' : 'stone-ahead'}
            style={[
              styles.stone,
              { width: w, height: h, borderRadius: h / 2, transform: [{ translateY: -rise }] },
              on && styles.stoneOn,
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  chart: { gap: space.xs },
  cells: { flexDirection: 'row', gap: space.xs },
  monthCells: { gap: 2 },
  gutter: { paddingRight: size.chart.gutter },
  cell: { flex: 1, alignItems: 'center', textAlign: 'center' },
  value: { color: color.muted },
  end: { flex: 1, textAlign: 'right' },
  ends: { justifyContent: 'space-between' },
  // The window: a top and a bottom rail, and a thin track for every day, filled up to its time.
  window: {
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: color.line,
    paddingRight: size.chart.gutter,
  },
  area: { height: size.chart.height },
  slot: { justifyContent: 'flex-end' },
  track: {
    flex: 1,
    justifyContent: 'flex-end',
    borderRadius: size.chart.bar / 2,
    backgroundColor: color.banner,
  },
  goal: { position: 'absolute', left: 0, right: 0, flexDirection: 'row', alignItems: 'center', height: 2 },
  goalLine: { flex: 1 },
  goalLabel: { width: size.chart.gutter, textAlign: 'right', color: color.text, lineHeight: 16, marginTop: -1 },
  path: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stone: { borderWidth: 1.5, borderColor: color.bar },
  stoneOn: { backgroundColor: color.ink, borderColor: color.ink },
});
