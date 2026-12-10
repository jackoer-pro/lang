// Design tokens from docs/FRONTEND_GUIDELINES.md (measured from the app boards, 2026-12-05).
// Screens read every colour, size and font from here: no hex codes or font sizes inside screens.
import type { TextStyle } from 'react-native';

/** v1 is light only. Stone, warm grey and Huế dark wood; no red anywhere in the app (PRD §5). */
export const color = {
  bg: '#F1ECE4',
  surface: '#FAF7F2',
  banner: '#E6E0D6',
  border: '#DDD5C9',
  text: '#2B2926',
  muted: '#68625B',
  /** Huế dark wood (12-09): everything you press, today's bar, crossed stones. */
  ink: '#3A2F28',
  bar: '#857D73',
  /** Decoration only (scan arcs, the goal line), never text. */
  line: '#B9B1A6',
  /** Inside the drop and ripple drawing only, never for text. The gradient stops are the board's. */
  drop: {
    mid: '#7D756B',
    deep: '#5F584F',
    edge: '#857D73',
    light: '#FFFFFF',
    glow: '#FDFCFA',
    pale: '#E9E4DC',
    stone: '#BDB5AA',
    outline: '#6A635A',
    shade: '#4E4842',
    /** The rings on the pond: the water's own shadow and its lit edge. */
    ring: '#4E625F',
    ringLit: '#FFF7EC',
  },
} as const;

/** Font family names as registered by useFonts() in src/app/_layout.tsx. */
export const font = {
  lora600: 'Lora_600SemiBold',
  lora400Italic: 'Lora_400Regular_Italic',
  viet400: 'BeVietnamPro_400Regular',
  viet500: 'BeVietnamPro_500Medium',
  viet600: 'BeVietnamPro_600SemiBold',
} as const;

const t = (fontFamily: string, fontSize: number, lineHeight?: number): TextStyle =>
  lineHeight === undefined
    ? { fontFamily, fontSize }
    : { fontFamily, fontSize, lineHeight: Math.round(fontSize * lineHeight) };

/** The type scale. Custom fonts carry their weight in the family name, so no fontWeight here. */
export const type = {
  timer: t(font.lora600, 60, 1.0),
  title: t(font.lora600, 30, 1.2),
  stat: t(font.lora600, 24, 1.2),
  section: t(font.lora600, 22, 1.25),
  quote: t(font.lora400Italic, 17, 1.5),
  buttonLg: t(font.viet600, 17),
  button: t(font.viet600, 16),
  sheetTitle: t(font.viet600, 17),
  body: t(font.viet400, 16, 1.5),
  row: t(font.viet500, 15),
  small: t(font.viet400, 14, 1.55),
  label: t(font.viet600, 13),
  segment: t(font.viet500, 14),
  segmentActive: t(font.viet600, 14),
  tab: t(font.viet500, 12),
  tabActive: t(font.viet600, 12),
} as const satisfies Record<string, TextStyle>;

/** Spacing steps: 4, 6, 8, 10, 12, 14, 16, 20, 24, 32. Screens use 20 at the sides, 14–16 between blocks. */
export const space = {
  xxs: 4,
  xs: 6,
  sm: 8,
  sm2: 10,
  md: 12,
  md2: 14,
  lg: 16,
  side: 20,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  bar: 6,
  chip: 10,
  input: 12,
  button: 14,
  card: 18,
  pill: 999,
} as const;

/** The only shadow in the app: the selected segment chip. Everything else is flat, with borders. */
export const shadow = {
  chip: { boxShadow: '0 1px 2px rgba(31,42,46,0.18)' },
} as const;

export const size = {
  tabBar: 58,
  tabIcon: 24,
  tabIconStroke: 1.8,
  button: 54,
  buttonLg: 58,
  textButton: 44,
  row: 52,
  input: 50,
  minTarget: 44,
  segment: 40,
  icon: 20,
  rowIcon: 18,
  codeBox: { width: 52, height: 58, dot: 12 },
  stepDot: 8,
  stepDotCurrent: 22,
  chart: { height: 110, bar: 8, monthBar: 4, gutter: 36 },
  stone: { width: 13, height: 9, milestone: 19 },
  drop: 150,
  /** The drop hanging under the eave on the Lắng tab. */
  hangingDrop: 24,
  /** assets/pond.jpg is painted at 390 × 460; the drop lands at x 265, 125 above the bottom. */
  pond: { width: 390, height: 460, landX: 265, landFromBottom: 125 },
} as const;

/** Dynamic Type follows the phone up to 1.35× (FRONTEND_GUIDELINES › Accessibility). */
export const maxFontScale = 1.35;
