// Types shared by keys.ts (web preview and tests) and keys.ios.ts (iPhone).
export type ScanPurpose = 'pair' | 'unlock' | 'parent';

/** Drops are the only keys since grill Q64. */
export type KeyKind = 'drop';

/** A read chip, already hashed. Raw UIDs never leave keys.ios.ts outside development builds. */
export type ScannedKey = { hash: string; kind: KeyKind };

export type ScanResult =
  | { status: 'paired' | 'already-paired' | 'not-paired'; key: ScannedKey }
  | { status: 'not-lang' | 'cancelled' | 'read-failed' };

export type KeyChangeError = 'max-keys' | 'last-key' | 'blocked';
export type KeyChangeResult = { ok: true } | { ok: false; error: KeyChangeError };
