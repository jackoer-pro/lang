// What a read chip means, and pairing or removing keys (APP_FLOW › Any scan, rule 4; ADR 0002).
// keys.ios.ts hands it the chip's hash; it checks Lắng's list first, then the keys on this phone.
// Plain code over the store and the list, so the tests run without a phone.
import type { Auth, KeyChangeError, KeyChangeResult, ScannedKey, ScanPurpose, ScanResult } from '@/native/keys.types';
import type { Store } from '@/store/store';

import type { KeyList } from './list';

export type Keyring = ReturnType<typeof createKeyring>;

export function createKeyring(store: Pick<Store, 'keys' | 'pairKey' | 'removeKey'>, list: KeyList) {
  /**
   * `hash` is null when the chip's ID isn't a UID at all. A chip not on the list is `not-lang`
   * even if it was paired before (a test coin from a development build, in a production one).
   */
  async function classify(hash: string | null, purpose: ScanPurpose): Promise<ScanResult> {
    const kind = hash === null ? undefined : list.get(hash);
    if (hash === null || kind === undefined) return { status: 'not-lang' };
    const key: ScannedKey = { hash, kind };
    const paired = (await store.keys()).some((k) => k.hash === hash);
    if (purpose === 'pair') return { status: paired ? 'already-paired' : 'not-paired', key };
    return { status: paired ? 'paired' : 'not-paired', key };
  }

  /** Pairs a scanned key. The list is checked again here: a key made up in code is refused too. */
  async function pair(key: ScannedKey, auth?: Auth): Promise<KeyChangeResult> {
    if (list.get(key.hash) !== key.kind) return { ok: false, error: 'not-lang' };
    const r = await store.pairKey(key, auth);
    return r.ok ? { ok: true } : r;
  }

  async function remove(id: number, auth?: Auth): Promise<KeyChangeResult> {
    return store.removeKey(id, auth);
  }

  return { classify, pair, remove };
}

const NOT_LANG = 'Đây không phải chìa Lắng. Nếu bạn vừa mua giọt Lắng mới, hãy cập nhật ứng dụng.';
const ALREADY_PAIRED = 'Chìa này đã được ghép rồi';

/** What the screen says after a scan (APP_FLOW › Any scan). Null: nothing to say. */
export function scanMessage(result: ScanResult, purpose: ScanPurpose): string | null {
  switch (result.status) {
    case 'not-lang':
      return NOT_LANG;
    case 'already-paired':
      return ALREADY_PAIRED;
    case 'not-paired':
      return purpose === 'pair' ? null : 'Chìa này chưa được ghép với máy';
    default:
      return null; // paired: it worked; cancelled: back; read-failed: iOS's sheet offers a retry
  }
}

/** What Cài đặt says when a key can't be paired or removed. Null: the screen asks for a key or code, or hides the button. */
export function keyChangeMessage(error: KeyChangeError): string | null {
  switch (error) {
    case 'max-keys':
      return 'Tối đa 2 chìa';
    case 'blocked':
      return 'Chỉ sửa được khi không đang lắng';
    case 'already-paired':
      return ALREADY_PAIRED;
    case 'not-lang':
      return NOT_LANG;
    default:
      return null; // needs-parent: ask for a key or the code first; last-key: "Xóa" is hidden
  }
}
