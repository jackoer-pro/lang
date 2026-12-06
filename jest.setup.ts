// The NFC library throws at import when its native module is missing, which is always the case
// under Jest. Screens that import src/native/keys.ios.ts render against this stand-in: every read
// is cancelled, as when the owner closes the scan sheet. keys.ios.test.ts replaces it with its own.
// (The Screen Time library already returns safe defaults without its native module.)
jest.mock('react-native-nfc-manager', () => ({
  __esModule: true,
  default: {
    start: jest.fn(async () => {}),
    requestTechnology: jest.fn(async () => {
      throw new Error('cancelled');
    }),
    getTag: jest.fn(async () => null),
    setAlertMessageIOS: jest.fn(async () => {}),
    cancelTechnologyRequest: jest.fn(async () => {}),
  },
  NfcTech: { MifareIOS: 'MifareIOS' },
}));

// expo-notifications under Jest has no notification centre: nothing was tapped, and permission is
// granted. Only the calls the app makes are stood in; a test that needs more mocks it itself.
jest.mock('expo-notifications', () => ({
  useLastNotificationResponse: () => null,
  requestPermissionsAsync: jest.fn(async () => ({ status: 'granted', granted: true })),
}));
