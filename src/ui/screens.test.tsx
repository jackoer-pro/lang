// The Lắng and Tiến bộ tabs, built ahead with sample numbers (docs/expect/2026-12-09-cinematic-look.md
// rows 2–6). Kept outside src/app so expo-router never treats the test as a route.
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AccessibilityInfo, Animated } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import LangTab from '@/app/(main)/(tabs)/lang';
import TienBoTab from '@/app/(main)/(tabs)/tien-bo';

import { maxFontScale } from './tokens';

jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

async function show(Screen: () => React.JSX.Element, reduceMotion = false) {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(reduceMotion);
  const view = await render(
    <SafeAreaProvider initialMetrics={metrics}>
      <Screen />
    </SafeAreaProvider>,
  );
  await act(async () => {});
  return view;
}

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

describe('Lắng tab', () => {
  test('idle: the block list, the length, "Lắng lại" and one status line', async () => {
    await show(LangTab);
    expect(screen.getByRole('header', { name: 'Lắng' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Danh sách chặn, 6 ứng dụng · 2 web' })).toBeOnTheScreen();
    expect(screen.getByLabelText('Lắng trong bao lâu')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Lắng lại' })).toBeOnTheScreen();
    expect(screen.getByText('Hôm nay 1 giờ 12 phút / 2 giờ · Lòng bền 5/21')).toBeOnTheScreen();
    // The words dropped on 12-09 stay dropped.
    expect(screen.queryByText(/Nước lắng thì trong/)).toBeNull();
  });

  test('"Lắng lại" starts a session: the drop falls, and the time, what is blocked and how to open show', async () => {
    await show(LangTab);
    const fall = jest.spyOn(Animated, 'sequence');
    await fireEvent.press(screen.getByRole('button', { name: 'Lắng lại' }));
    expect(fall).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText('Đang lắng, đã 0 phút')).toBeOnTheScreen();
    expect(screen.getByText('0:00')).toBeOnTheScreen();
    expect(screen.getByText('Đang chặn 6 ứng dụng, 2 web')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Mở khẩn cấp · còn 3 lần' })).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Lắng lại' })).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: 'Chạm giọt nước để mở' }));
    expect(screen.getByRole('button', { name: 'Lắng lại' })).toBeOnTheScreen();
  });

  test('with Reduce Motion on, the drop fades instead of falling', async () => {
    await show(LangTab, true);
    const fall = jest.spyOn(Animated, 'sequence');
    await fireEvent.press(screen.getByRole('button', { name: 'Lắng lại' }));
    expect(screen.getByText('Đang chặn 6 ứng dụng, 2 web')).toBeOnTheScreen();
    expect(fall).not.toHaveBeenCalled();
  });

  test('a timed session shows what is left and ends by itself', async () => {
    jest.useFakeTimers();
    await show(LangTab);
    await fireEvent.press(screen.getByRole('button', { name: '30 phút' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Lắng lại' }));
    expect(screen.getByLabelText('Đang lắng, còn 30 phút')).toBeOnTheScreen();
    expect(screen.getByText('0:30')).toBeOnTheScreen();
    await act(async () => jest.advanceTimersByTime(10 * 60_000));
    expect(screen.getByText('0:20')).toBeOnTheScreen();
    await act(async () => jest.advanceTimersByTime(20 * 60_000));
    expect(screen.getByRole('button', { name: 'Lắng lại' })).toBeOnTheScreen();
  });
});

describe('Tiến bộ tab', () => {
  test('today, the week as a window, the totals and Lòng bền with its credit', async () => {
    await show(TienBoTab);
    expect(screen.getByRole('header', { name: 'Tiến bộ' })).toBeOnTheScreen();
    expect(screen.getByText('1 giờ 12 phút')).toBeOnTheScreen();
    expect(screen.getByText('Còn 48 phút là đủ 2 giờ')).toBeOnTheScreen();
    expect(screen.getByText('7 ngày qua')).toBeOnTheScreen();
    expect(screen.getByRole('img', { name: '7 ngày qua: 5 ngày đạt mục tiêu 2 giờ' })).toBeOnTheScreen();
    expect(screen.getByText('18 giờ')).toBeOnTheScreen();
    expect(screen.getByText('9 ngày')).toBeOnTheScreen();
    expect(screen.getByText('Lòng bền 5/21')).toBeOnTheScreen();
    expect(screen.getByRole('img', { name: '5 trên 21 ngày' })).toBeOnTheScreen();
    expect(screen.getByText('Chỉ sợ lòng không bền.')).toBeOnTheScreen();
    expect(screen.getByText('Bác Hồ')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Chia sẻ' })).toBeOnTheScreen();
    for (const gone of [/Tổng đã lắng/, /Mốc tiếp/, /vạch đứt/, /Mục tiêu 2 giờ/]) expect(screen.queryByText(gone)).toBeNull();
  });

  test('Tháng shows the last 30 days and their total', async () => {
    await show(TienBoTab);
    await fireEvent.press(screen.getByRole('button', { name: 'Tháng' }));
    expect(screen.getByText('30 ngày qua')).toBeOnTheScreen();
    expect(screen.getByRole('img', { name: '30 ngày qua: 18 ngày đạt mục tiêu 2 giờ' })).toBeOnTheScreen();
    expect(screen.getByText('10/11')).toBeOnTheScreen();
    expect(screen.getByText('56 giờ')).toBeOnTheScreen();
  });
});

test('every text on both tabs stops growing at 1.35×', async () => {
  for (const Screen of [LangTab, TienBoTab]) {
    const { container, unmount } = await show(Screen);
    const texts = container.queryAll((n) => n.type === 'Text');
    expect(texts.length).toBeGreaterThan(8);
    for (const t of texts) expect(t.props.maxFontSizeMultiplier).toBe(maxFontScale);
    unmount();
  }
});
