// Threat model risk 10: raw chip IDs must not leave keys.ios.ts outside development builds.
const mockNfc = {
  start: jest.fn(async () => {}),
  requestTechnology: jest.fn(async () => 'MifareIOS'),
  getTag: jest.fn(async () => ({ id: '04a21b3c4d5e80' })),
  setAlertMessageIOS: jest.fn(async () => {}),
  cancelTechnologyRequest: jest.fn(async () => {}),
};
jest.mock('react-native-nfc-manager', () => ({ __esModule: true, default: mockNfc, NfcTech: { MifareIOS: 'MifareIOS' } }));
jest.mock('expo-crypto', () => ({
  CryptoDigestAlgorithm: { SHA256: 'SHA-256' },
  digestStringAsync: async (_alg: string, data: string) => require('crypto').createHash('sha256').update(data).digest('hex'),
}));

function loadWithVariant(variant: 'development' | 'production') {
  jest.resetModules();
  jest.doMock('expo-constants', () => ({ __esModule: true, default: { expoConfig: { extra: { variant } } } }));
  return require('./keys.ios') as typeof import('./keys.ios');
}

const HASH = 'f244e88ad869e6597bb9dcc88d58eea24a7e747549571c91555bd7679b4a2dcd';

test('a production build never returns the raw UID', async () => {
  const keys = loadWithVariant('production');
  await expect(keys.readChipDev()).resolves.toBeNull();
  const result = await keys.scan('unlock');
  expect(JSON.stringify(result)).not.toContain('04a21b3c4d5e80'.toUpperCase());
  expect(JSON.stringify(result)).not.toContain('04a21b3c4d5e80');
  expect(result).toEqual({ status: 'not-paired', key: { hash: HASH, kind: 'drop' } });
});

test('a development build shows the UID for the test coins list', async () => {
  const keys = loadWithVariant('development');
  await expect(keys.readChipDev()).resolves.toEqual({ uid: '04A21B3C4D5E80', hash: HASH });
});

test('a closed scan sheet is "cancelled" and always ends the NFC session', async () => {
  const keys = loadWithVariant('production');
  mockNfc.requestTechnology.mockRejectedValueOnce(new Error('UserCancel'));
  mockNfc.cancelTechnologyRequest.mockClear();
  await expect(keys.scan('pair')).resolves.toEqual({ status: 'cancelled' });
  expect(mockNfc.cancelTechnologyRequest).toHaveBeenCalled();
});
