// The Mã bố mẹ in the Keychain (BACKEND_STRUCTURE › The Keychain; APP_FLOW › Mã bố mẹ; grill Q62).
// 5 wrong tries in a row switch it off until a parent's key; nothing reads the clock, so moving it
// or restarting Lắng changes nothing. The store decides who may change it; this file keeps it.
import { CryptoDigestAlgorithm, digestStringAsync, getRandomBytes } from 'expo-crypto';

import { issueCodeProof, type CodeProof } from './proofs';

/** The Keychain as the store sees it: keychain.ts on the phone, testing/memoryVault.ts in tests. */
export interface Vault {
  get(name: string): Promise<string | null>;
  set(name: string, value: string): Promise<void>;
  delete(name: string): Promise<void>;
}

const CODE = 'parentCode'; // v1:<16-byte salt hex>:<SHA-256(salt + code) hex>
const TRIES = 'parentCodeTries'; // { wrong }, 0–5
const MAX_WRONG = 5;

export type CodeStatus = 'not-set' | 'on' | 'off';
export type CodeInputError = 'not-4-digits' | 'not-same';
export type CodeCheck =
  | { ok: true; proof: CodeProof }
  | { ok: false; error: 'wrong'; left: number }
  | { ok: false; error: 'off' }
  | { ok: false; error: 'not-set' };

/** Exactly 4 digits 0–9, typed the same twice. Null when fine. */
export function codeInputProblem(digits: string, repeat: string): CodeInputError | null {
  if (!/^[0-9]{4}$/.test(digits)) return 'not-4-digits';
  return digits === repeat ? null : 'not-same';
}

export function codeMessage(r: { error: 'wrong'; left: number } | { error: 'off' }): string {
  return r.error === 'wrong'
    ? `Sai mã. Còn ${r.left} lần thử`
    : 'Sai 5 lần nên mã đã khóa. Bố mẹ chạm giọt nước để mở lại.';
}

const sha256 = (s: string) => digestStringAsync(CryptoDigestAlgorithm.SHA256, s);
const hex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

export function createParentCode(vault: Vault) {
  async function wrongSoFar(): Promise<number> {
    const raw = await vault.get(TRIES);
    if (raw === null) return 0;
    try {
      const n: unknown = JSON.parse(raw).wrong;
      if (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= MAX_WRONG) return n;
    } catch {}
    return MAX_WRONG; // unreadable: off, as if guessed
  }

  async function status(): Promise<CodeStatus> {
    if ((await vault.get(CODE)) === null) return 'not-set';
    return (await wrongSoFar()) >= MAX_WRONG ? 'off' : 'on';
  }

  async function checkNow(digits: string): Promise<CodeCheck> {
    const saved = await vault.get(CODE);
    if (saved === null) return { ok: false, error: 'not-set' };
    const wrong = await wrongSoFar();
    if (wrong >= MAX_WRONG) return { ok: false, error: 'off' };
    // Counted before comparing, so closing Lắng mid-check can't win a free try.
    await vault.set(TRIES, JSON.stringify({ wrong: wrong + 1 }));
    const [version, salt, hash] = saved.split(':');
    if (version !== 'v1' || !salt || hash !== (await sha256(salt + digits))) {
      const left = MAX_WRONG - wrong - 1;
      return left > 0 ? { ok: false, error: 'wrong', left } : { ok: false, error: 'off' };
    }
    await vault.delete(TRIES);
    return { ok: true, proof: issueCodeProof() };
  }

  // One check at a time: two at once would both read the same count.
  let queue: Promise<unknown> = Promise.resolve();
  function check(digits: string): Promise<CodeCheck> {
    const result = queue.then(() => checkNow(digits));
    queue = result.catch(() => undefined);
    return result;
  }

  /** The caller (the store) has checked who may do this, and the digits. */
  async function save(digits: string): Promise<void> {
    const salt = hex(getRandomBytes(16));
    await vault.set(CODE, `v1:${salt}:${await sha256(salt + digits)}`);
    await vault.delete(TRIES);
  }

  /** A parent's key was accepted: the code is back on, with no wrong tries. */
  const reset = () => vault.delete(TRIES);

  /** Tôi, or a new install: no code at all. */
  async function clear(): Promise<void> {
    await vault.delete(CODE);
    await vault.delete(TRIES);
  }

  return { status, check, save, reset, clear };
}
