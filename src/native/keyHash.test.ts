import { hashUid, keyHashInput, normalizeUid } from './keyHash';

// expo-crypto is native; in tests it is replaced by Node's own SHA-256.
jest.mock('expo-crypto', () => ({
  CryptoDigestAlgorithm: { SHA256: 'SHA-256' },
  digestStringAsync: async (_alg: string, data: string) => require('crypto').createHash('sha256').update(data).digest('hex'),
}));

describe('chip UID hashing', () => {
  test('separators and case are normalised (NTAG213 has a 7-byte UID)', () => {
    expect(normalizeUid('04:a2:1b:3c:4d:5e:80')).toBe('04A21B3C4D5E80');
    expect(normalizeUid('04a21b3c4d5e80')).toBe('04A21B3C4D5E80');
  });

  test.each(['', 'hello', '04A', '04A21B3C4D5E8', '04'.repeat(11)])('%p is not a UID', (bad) => {
    expect(() => normalizeUid(bad)).toThrow('Not a chip UID');
  });

  test('the hash is SHA-256 of "lang-keys-v1:" + uppercase UID, as hex', async () => {
    // A made-up chip ID and its hash: test vectors, not secrets (hence the gitleaks:allow marks).
    expect(keyHashInput('04:a2:1b:3c:4d:5e:80')).toBe('lang-keys-v1:04A21B3C4D5E80'); // gitleaks:allow
    // Known answer, computed outside the app: python3 -c "import hashlib; print(hashlib.sha256(b'lang-keys-v1:04A21B3C4D5E80').hexdigest())" gitleaks:allow
    await expect(hashUid('04a21b3c4d5e80')).resolves.toBe('f244e88ad869e6597bb9dcc88d58eea24a7e747549571c91555bd7679b4a2dcd');
  });
});
