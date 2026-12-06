// The web preview and the iPhone must offer the same module surface, so screens work on both.
jest.mock('react-native-device-activity', () => ({}));
jest.mock('react-native-nfc-manager', () => ({ __esModule: true, default: {}, NfcTech: {} }));

test.each([
  ['blocking', () => require('./blocking'), () => require('./blocking.ios')],
  ['keys', () => require('./keys'), () => require('./keys.ios')],
  ['notifications', () => require('./notifications'), () => require('./notifications.ios')],
])('%s: web and iPhone export the same names', (_name, web, ios) => {
  expect(Object.keys(ios()).sort()).toEqual(Object.keys(web()).sort());
});
