// Step 6 rows 1, 4 and 5: the gallery shows every component, and across all of them text stops
// growing at 1.35×, controls grow rather than cut, and every control is labelled and big enough.
// Kept outside src/app so expo-router never treats the test as a route.
import { render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Gallery from '@/app/(main)/dev/gallery';

import { maxFontScale, size } from './tokens';

const COMPONENTS = [
  'Primary button',
  'Text button',
  'List group + row',
  'Card',
  'Banner',
  'Segmented control',
  'Switch',
  'Text input',
  'Code boxes',
  'Tab bar',
  'Step dots',
  'Drop and ripple',
  'Dawn pond scene',
  '7-day chart',
  'Lòng bền stepping stones',
];

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

async function renderGallery() {
  return render(
    <SafeAreaProvider initialMetrics={metrics}>
      <Gallery />
    </SafeAreaProvider>,
  );
}

const flat = (el: { props: { style?: unknown } }) => StyleSheet.flatten(el.props.style as never) ?? {};

test('every component in FRONTEND_GUIDELINES has a section', async () => {
  await renderGallery();
  const headers = screen.getAllByRole('header').map((h) => h.props.children);
  expect(headers).toEqual(['Thư viện', ...COMPONENTS]);
});

test('every text stops growing at 1.35× (Dynamic Type)', async () => {
  const { container } = await renderGallery();
  // The code boxes' input is a hidden 1-point field that only opens the number pad.
  const texts = container.queryAll(
    (n) => n.type === 'Text' || (n.type === 'TextInput' && n.props.testID !== 'code-input'),
  );
  expect(texts.length).toBeGreaterThan(50);
  for (const t of texts) expect(t.props.maxFontSizeMultiplier).toBe(maxFontScale);
});

test('every control is labelled, at least 44 × 44 to the touch, and grows rather than cuts', async () => {
  await renderGallery();
  const controls = [
    ...screen.getAllByRole('button'),
    ...screen.getAllByRole('tab'),
    ...screen.getAllByRole('switch'),
  ];
  expect(controls.length).toBeGreaterThan(20);
  for (const c of controls) {
    const label = c.props.accessibilityLabel ?? c.props['aria-label'];
    expect(label).toEqual(expect.any(String));
    expect(label.length).toBeGreaterThan(0);
    if (c.props.role === 'switch' || c.props.accessibilityRole === 'switch') continue; // the iOS switch is native
    const style = flat(c);
    const slop = typeof c.props.hitSlop === 'number' ? c.props.hitSlop : 0;
    const target = (style.minHeight ?? 0) + 2 * slop;
    expect(`${label}: ${target >= size.minTarget ? 'big enough' : target}`).toBe(`${label}: big enough`);
    expect(`${label}: ${style.height === undefined ? 'grows' : style.height}`).toBe(`${label}: grows`);
  }
});

test('drawings are one image with a sentence; icons are hidden', async () => {
  await renderGallery();
  const images = screen.getAllByRole('img').map((i) => i.props['aria-label']);
  expect(images).toEqual(
    expect.arrayContaining(['Bước 3 trên 5', 'Giọt nước Lắng', '7 ngày qua: 5 ngày đạt mục tiêu 2 giờ', '5 trên 21 ngày']),
  );
  expect(screen.queryByTestId('chevron')).toBeNull();
  expect(screen.queryByTestId('lock')).toBeNull();
});
