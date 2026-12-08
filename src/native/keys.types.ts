// Types shared by keys.ts (web preview and tests) and keys.ios.ts (iPhone).
export type ScanPurpose = 'pair' | 'unlock' | 'parent';

/** Drops are the only keys since grill Q64. */
export type KeyKind = 'drop';

/** A read chip, already hashed. Raw UIDs never leave keys.ios.ts outside development builds. */
export type ScannedKey = { hash: string; kind: KeyKind };

export type ScanResult =
  | { status: 'paired' | 'already-paired' | 'not-paired'; key: ScannedKey }
  | { status: 'not-lang' | 'cancelled' | 'read-failed' };

/** A key on this phone (Cài đặt › Chìa Lắng). */
export interface PairedKey {
  id: number;
  hash: string;
  kind: KeyKind;
  name: string;
  pairedAt: number;
}

/**
 * Why a key wasn't paired or removed: at most 2 keys; never the last one; not during a block;
 * in Nhà only with a parent's key or the Mã bố mẹ; already on this phone; not on Lắng's list.
 */
export type KeyChangeError = 'max-keys' | 'last-key' | 'blocked' | 'needs-parent' | 'already-paired' | 'not-lang';
export type KeyChangeResult = { ok: true } | { ok: false; error: KeyChangeError };

/** A parent's (or, in Tôi, the owner's) say-so: a paired key's hash, or a right Mã bố mẹ (store.ts). */
export type { Auth } from '@/store/store';
