// Every screen in APP_FLOW › Screens has a route, and the tab bar matches the boards.
import { screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

// Kept outside src/app so expo-router never treats the test as a route.
// Relative to the repo root, where jest runs.
const appDir = './src/app';

const APP_FLOW_ROUTES = [
  ['/setup/welcome', 'Lắng dành cho ai?'],
  ['/setup/screen-time', 'Thời gian sử dụng'],
  ['/setup/pair', 'Ghép giọt nước'],
  ['/setup/list', 'Danh sách chặn'],
  ['/setup/passcode', 'Mã bố mẹ'],
  ['/lang', 'Lắng'],
  ['/tien-bo', 'Tiến bộ'],
  ['/lich', 'Lịch'],
  ['/cai-dat', 'Cài đặt'],
  ['/lich/new', 'Lịch mới'],
  ['/lich/3', 'Sửa lịch'],
  ['/khan-cap', 'Mở khẩn cấp'],
  ['/dev/spike', 'Thử iPhone'],
] as const;

describe('routes', () => {
  test.each(APP_FLOW_ROUTES)('%s opens its screen', async (url, title) => {
    await renderRouter(appDir, { initialUrl: url });
    expect(await screen.findByRole('header', { name: title })).toBeOnTheScreen();
    expect(screen).toHavePathname(url);
  }, 30_000); // the first one loads the whole app: over 5 s on a cold Windows run

  test('the first route opens the Lắng tab', async () => {
    await renderRouter(appDir, { initialUrl: '/' });
    expect(await screen.findByRole('header', { name: 'Lắng' })).toBeOnTheScreen();
    expect(screen).toHavePathname('/lang');
  });
});

describe('development screens in a release build', () => {
  const g = globalThis as { __DEV__?: boolean };
  beforeEach(() => {
    g.__DEV__ = false;
  });
  afterEach(() => {
    g.__DEV__ = true;
  });

  test.each(['/dev/spike', '/dev/gallery'])('%s sends you to the Lắng tab', async (url) => {
    await renderRouter(appDir, { initialUrl: url });
    expect(await screen.findByRole('header', { name: 'Lắng' })).toBeOnTheScreen();
    expect(screen).toHavePathname('/lang');
  });

  test('Cài đặt has no link to the iPhone test screen', async () => {
    await renderRouter(appDir, { initialUrl: '/cai-dat' });
    await screen.findByRole('header', { name: 'Cài đặt' });
    expect(screen.queryByText('Màn thử iPhone (bản phát triển)')).toBeNull();
  });
});

describe('tab bar', () => {
  test('shows the 4 tabs in board order, with Lắng selected', async () => {
    await renderRouter(appDir, { initialUrl: '/lang' });
    const tabs = await screen.findAllByRole('tab');
    expect(tabs).toHaveLength(4);
    ['Lắng', 'Tiến bộ', 'Lịch', 'Cài đặt'].forEach((name, i) => expect(tabs[i]).toHaveAccessibleName(name));
    expect(screen.getByRole('tab', { name: 'Lắng', selected: true })).toBeOnTheScreen();
    expect(screen.getByRole('tab', { name: 'Lịch', selected: false })).toBeOnTheScreen();
  });

  test('is not on setup screens, and no app screen waits under Setup 1', async () => {
    await renderRouter(appDir, { initialUrl: '/setup/welcome' });
    await screen.findByRole('header', { name: 'Lắng dành cho ai?' });
    expect(screen.queryAllByRole('tab', { includeHiddenElements: true })).toHaveLength(0);
    expect(screen.queryAllByRole('header', { name: 'Lắng', includeHiddenElements: true })).toHaveLength(0);
  });

  test('a sheet opened from a link sits over the tabs', async () => {
    await renderRouter(appDir, { initialUrl: '/lich/new' });
    await screen.findByRole('header', { name: 'Lịch mới' });
    expect(screen.getAllByRole('tab', { includeHiddenElements: true })).toHaveLength(4);
  });
});
