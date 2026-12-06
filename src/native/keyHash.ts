// The key list's hash (BACKEND_STRUCTURE › The key list): h = SHA-256("lang-keys-v1:" + UID),
// with the UID as uppercase hex and no separators. scripts/keys.mjs (step 4) must use the same rule.
import { CryptoDigestAlgorithm, digestStringAsync } from 'expo-crypto';

const PREFIX = 'lang-keys-v1:';

/** "04:a2:1b…" or "04a21b…" → "04A21B…". Throws on anything that isn't a 4–10 byte UID. */
export function normalizeUid(raw: string): string {
  const hex = raw.replace(/[\s:-]/g, '').toUpperCase();
  if (!/^[0-9A-F]+$/.test(hex) || hex.length % 2 !== 0 || hex.length < 8 || hex.length > 20) {
    throw new Error('Not a chip UID');
  }
  return hex;
}

export function keyHashInput(rawUid: string): string {
  return PREFIX + normalizeUid(rawUid);
}

export async function hashUid(rawUid: string): Promise<string> {
  return digestStringAsync(CryptoDigestAlgorithm.SHA256, keyHashInput(rawUid));
}
