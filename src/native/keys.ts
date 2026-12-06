// The only door to NFC (TECH_STACK › Rules; BACKEND_STRUCTURE › API).
// This file runs in the web preview and in tests; keys.ios.ts is the iPhone version
// (Metro picks it by platform). Both export the same names and types.
import type { KeyChangeResult, ScannedKey, ScanPurpose, ScanResult } from './keys.types';

export type { KeyChangeError, KeyChangeResult, KeyKind, ScannedKey, ScanPurpose, ScanResult } from './keys.types';

/** Opens the iOS scan sheet. There is no NFC in a browser, so the preview reports a cancelled scan. */
export async function scan(_purpose: ScanPurpose): Promise<ScanResult> {
  return { status: 'cancelled' };
}

/** Saves a key. The rules (at most 2, not during a block) arrive with store.ts in step 4. */
export async function pair(_key: ScannedKey): Promise<KeyChangeResult> {
  return { ok: false, error: 'blocked' };
}

/** Removes a key; never the last one (APP_FLOW rule 4). Step 4. */
export async function remove(_id: number): Promise<KeyChangeResult> {
  return { ok: false, error: 'blocked' };
}

/** Development builds only: the raw chip UID, for the test coins' list. Null elsewhere. */
export async function readChipDev(): Promise<{ uid: string; hash: string } | null> {
  return null;
}
