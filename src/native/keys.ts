// The only door to NFC (TECH_STACK › Rules; BACKEND_STRUCTURE › API).
// This file runs in the web preview and in tests; keys.ios.ts is the iPhone version
// (Metro picks it by platform). Both export the same names and types.
import type { Auth, KeyChangeResult, PairedKey, ScannedKey, ScanPurpose, ScanResult } from './keys.types';

export type { Auth, KeyChangeError, KeyChangeResult, KeyKind, PairedKey, ScannedKey, ScanPurpose, ScanResult } from './keys.types';

/** Opens the iOS scan sheet. There is no NFC in a browser, so the preview reports a cancelled scan. */
export async function scan(_purpose: ScanPurpose): Promise<ScanResult> {
  return { status: 'cancelled' };
}

/** The keys on this phone. The preview has no lang.db yet (screens bring a preview store in step 7). */
export async function list(): Promise<PairedKey[]> {
  return [];
}

/** The rules live in src/keys/keyring.ts and store.ts; the preview can't scan, so it never pairs. */
export async function pair(_key: ScannedKey, _auth?: Auth): Promise<KeyChangeResult> {
  return { ok: false, error: 'not-lang' };
}

export async function remove(_id: number, _auth?: Auth): Promise<KeyChangeResult> {
  return { ok: false, error: 'last-key' };
}

/** Development builds only: the raw chip UID, for the test coins' list. Null elsewhere. */
export async function readChipDev(): Promise<{ uid: string; hash: string } | null> {
  return null;
}
