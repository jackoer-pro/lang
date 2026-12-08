// Threat model risk 10: raw chip IDs must not leave keys.ios.ts outside development builds.
// The store is a real one in memory, and the key list holds the made-up chip below.
const mockNfc = {
  start: jest.fn(async () => {}),
  requestTechnology: jest.fn(async () => 'MifareIOS'),
  getTag: jest.fn(async (): Promise<{ id: string } | null> => ({ id: '04a21b3c4d5e80' })),
  setAlertMessageIOS: jest.fn(async () => {}),
  cancelTechnologyRequest: jest.fn(async () => {}),
};
jest.mock('react-native-nfc-manager', () => ({ __esModule: true, default: mockNfc, NfcTech: { MifareIOS: 'MifareIOS' } }));
jest.mock('expo-crypto', () => ({
  CryptoDigestAlgorithm: { SHA256: 'SHA-256' },
  digestStringAsync: async (_alg: string, data: string) => require('crypto').createHash('sha256').update(data).digest('hex'),
}));

// A made-up chip ID's hash: a test vector, not a secret (see keyHash.test.ts). gitleaks:allow
const HASH = 'f244e88ad869e6597bb9dcc88d58eea24a7e747549571c91555bd7679b4a2dcd';

function loadWithVariant(variant: 'development' | 'production') {
  jest.resetModules();
  jest.doMock('expo-constants', () => ({ __esModule: true, default: { expoConfig: { extra: { variant, keyList: [{ h: HASH, k: 'drop' }] } } } }));
  jest.doMock('@/store/open', () => {
    const { createStore } = require('@/store/store');
    const { nodeDb } = require('@/store/testing/nodeDb');
    const { memoryVault } = require('@/store/testing/memoryVault');
    const store = createStore(nodeDb(), memoryVault());
    return { openStore: () => store };
  });
  return require('./keys.ios') as typeof import('./keys.ios');
}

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

test('scan, pair, then the same key unlocks: the phone path end to end', async () => {
  const keys = loadWithVariant('production');
  const first = await keys.scan('pair');
  if (first.status !== 'not-paired') throw new Error(first.status);
  await expect(keys.pair(first.key)).resolves.toEqual({ ok: true });
  await expect(keys.list()).resolves.toMatchObject([{ name: 'Giọt nước', hash: HASH }]);
  await expect(keys.scan('pair')).resolves.toMatchObject({ status: 'already-paired' });
  await expect(keys.scan('unlock')).resolves.toMatchObject({ status: 'paired', key: { hash: HASH } });
});

test("a chip whose ID isn't a UID, or isn't on the list, is not a Lắng key", async () => {
  const keys = loadWithVariant('production');
  mockNfc.getTag.mockResolvedValueOnce({ id: 'zz' });
  await expect(keys.scan('pair')).resolves.toEqual({ status: 'not-lang' });
  mockNfc.getTag.mockResolvedValueOnce({ id: '04112233445566' });
  await expect(keys.scan('pair')).resolves.toEqual({ status: 'not-lang' });
});

test('a closed scan sheet is "cancelled" and always ends the NFC session', async () => {
  const keys = loadWithVariant('production');
  mockNfc.requestTechnology.mockRejectedValueOnce(new Error('UserCancel'));
  mockNfc.cancelTechnologyRequest.mockClear();
  await expect(keys.scan('pair')).resolves.toEqual({ status: 'cancelled' });
  expect(mockNfc.cancelTechnologyRequest).toHaveBeenCalled();
});
