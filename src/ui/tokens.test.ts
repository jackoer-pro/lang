// The contrast promises in FRONTEND_GUIDELINES › Tokens and › Accessibility, checked against the
// real token values so a colour change that breaks them fails CI.
import { color } from './tokens';

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

describe('token contrast (WCAG)', () => {
  test.each([
    ['text on bg', color.text, color.bg, 12.3],
    ['muted on bg', color.muted, color.bg, 5.1],
    ['muted on banner', color.muted, color.banner, 4.6],
    ['bg text on an ink button', color.bg, color.ink, 11.0],
  ])('%s is %s:1 or more, and at least 4.5:1', (_name, fg, bg, documented) => {
    const ratio = contrast(fg, bg);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
    expect(ratio).toBeCloseTo(documented, 1);
  });

  test('past-day chart bars on surface are at least 3:1 (meaningful graphics)', () => {
    expect(contrast(color.bar, color.surface)).toBeGreaterThanOrEqual(3);
  });

  test('no red: every token has more green than red minus a small margin', () => {
    const all = [color.bg, color.surface, color.banner, color.border, color.text, color.muted, color.ink, color.bar, color.line];
    for (const hex of all) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      expect(r - g).toBeLessThan(12);
    }
  });
});
