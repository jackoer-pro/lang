// Plan step 5 (BACKEND_STRUCTURE › The Keychain, Validation; APP_FLOW › Mã bố mẹ; grill Q62;
// threat model risk 1). 5 wrong tries in a row switch the code off until a parent's key; nothing
// reads the clock, so moving it or restarting Lắng changes nothing.
import { keychain } from '../../src/store/keychain';
import { codeMessage, type Vault } from '../../src/store/parent-code';
import { createStore, type Store } from '../../src/store/store';
import { memoryVault } from '../../src/store/testing/memoryVault';
import { nodeDb } from '../../src/store/testing/nodeDb';

const sha256 = (s: string) => require('crypto').createHash('sha256').update(s).digest('hex') as string;

// expo-crypto and expo-secure-store are native; here they are Node's crypto and jest.fn()s.
const mockLog: string[] = [];
jest.mock('expo-crypto', () => ({
  CryptoDigestAlgorithm: { SHA256: 'SHA-256' },
  digestStringAsync: async (_alg: string, data: string) => {
    mockLog.push('hash');
    return require('crypto').createHash('sha256').update(data).digest('hex');
  },
  getRandomBytes: (n: number) => new Uint8Array(require('crypto').randomBytes(n)),
}));
jest.mock('expo-secure-store', () => ({
  WHEN_UNLOCKED_THIS_DEVICE_ONLY: 'mock-when-unlocked-this-device-only',
  getItemAsync: jest.fn(async () => null),
  setItemAsync: jest.fn(async () => undefined),
  deleteItemAsync: jest.fn(async () => undefined),
}));

const KEY = 'b'.repeat(64); // a paired drop's hash
const UNKNOWN_TAG = 'c'.repeat(64);
const CODE = '2468';
const WRONG = '0000';

/** Cho con, set up: the code made on Setup 5, one paired key. `open()` restarts Lắng. */
async function nha(vault: Vault = memoryVault()) {
  const db = nodeDb();
  let t = new Date(2027, 0, 4, 8).getTime();
  const open = () => createStore(db, vault, () => t);
  const store = await open();
  expect(await store.setCode(CODE, CODE)).toEqual({ ok: true });
  await store.finishSetup('nha');
  await db.runAsync(`INSERT INTO keys (hash, kind, name, paired_at) VALUES (?, 'drop', 'Giọt nước', ?)`, [KEY, t]);
  return { store, vault, open, moveClock: (ms: number) => (t += ms) };
}

async function wrongTimes(store: Store, n: number) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(await store.checkCode(WRONG));
  return out;
}

const OFF = { ok: false, error: 'off' };

test('row 1: a wrong code 1–4 times counts down, gives no proof and changes nothing', async () => {
  const { store, vault } = await nha();
  const saved = await vault.get('parentCode');
  const results = await wrongTimes(store, 4);
  expect(results).toEqual([4, 3, 2, 1].map((left) => ({ ok: false, error: 'wrong', left })));
  expect(results.map((r) => codeMessage(r as { error: 'wrong'; left: number }))).toEqual([
    'Sai mã. Còn 4 lần thử',
    'Sai mã. Còn 3 lần thử',
    'Sai mã. Còn 2 lần thử',
    'Sai mã. Còn 1 lần thử',
  ]);
  expect(await vault.get('parentCode')).toBe(saved);
  expect(await store.codeStatus()).toBe('on');
});

test('row 2: the 5th wrong code switches it off; the right code, a moved clock or a restart change nothing', async () => {
  const { store, open, moveClock } = await nha();
  const fifth = (await wrongTimes(store, 5))[4]!;
  expect(fifth).toEqual(OFF);
  expect(codeMessage(fifth as { error: 'off' })).toBe('Sai 5 lần nên mã đã khóa. Bố mẹ chạm giọt nước để mở lại.');
  expect(await store.checkCode(CODE)).toEqual(OFF);
  moveClock(30 * 86_400_000);
  expect(await store.checkCode(CODE)).toEqual(OFF);
  const restarted = await open();
  expect(await restarted.codeStatus()).toBe('off');
  expect(await restarted.checkCode(CODE)).toEqual(OFF);
});

test("row 2: any parent's key the store accepts switches it back on, with the count at 0", async () => {
  const { store } = await nha();
  await wrongTimes(store, 5);
  expect(await store.setGoal(3, { key: UNKNOWN_TAG })).toEqual({ ok: false, error: 'needs-parent' });
  expect(await store.codeStatus()).toBe('off');
  expect(await store.setGoal(3, { key: KEY })).toEqual({ ok: true }); // scanned to change the goal, not to unlock
  expect(await store.codeStatus()).toBe('on');
  expect(await store.checkCode(WRONG)).toEqual({ ok: false, error: 'wrong', left: 4 });
});

test('row 3: a first open with no lang.db deletes old Keychain items before Setup 1', async () => {
  const vault = memoryVault();
  await vault.set('parentCode', `v1:${'0'.repeat(32)}:${sha256('0'.repeat(32) + CODE)}`);
  await vault.set('parentCodeTries', JSON.stringify({ wrong: 5 }));
  const store = await createStore(nodeDb(), vault);
  expect(await vault.get('parentCode')).toBeNull();
  expect(await vault.get('parentCodeTries')).toBeNull();
  expect(await store.codeStatus()).toBe('not-set');
});

test("row 3: if the Keychain can't be cleared, lang.db isn't made, so the next open tries again", async () => {
  const db = nodeDb();
  const vault = memoryVault();
  await vault.set('parentCode', 'old');
  const locked: Vault = { ...vault, delete: async () => Promise.reject(new Error('Keychain locked')) };
  await expect(createStore(db, locked)).rejects.toThrow('Keychain locked');
  await createStore(db, vault);
  expect(await vault.get('parentCode')).toBeNull();
});

test('row 4: the right code gives one proof the store accepts once, and the count goes back to 0', async () => {
  const { store, moveClock } = await nha();
  await wrongTimes(store, 3);
  await store.startSession(30);
  const right = await store.checkCode(CODE);
  if (!right.ok) throw new Error(`right code refused: ${JSON.stringify(right)}`);
  expect(await store.endEarly({ code: right.proof })).toEqual({ ok: true });
  moveClock(60_000);
  await store.startSession(30);
  expect(await store.endEarly({ code: right.proof })).toEqual({ ok: false, error: 'needs-parent' });
  expect(await store.checkCode(WRONG)).toEqual({ ok: false, error: 'wrong', left: 4 });
});

describe('row 5: making and changing the code', () => {
  test.each([
    ['123', '123', 'not-4-digits'],
    ['12345', '12345', 'not-4-digits'],
    ['12a4', '12a4', 'not-4-digits'],
    ['١٢٣٤', '١٢٣٤', 'not-4-digits'], // Arabic-Indic digits are not 0–9
    [' 1234', ' 1234', 'not-4-digits'],
    ['1234', '1243', 'not-same'],
  ])('%p then %p is refused (%s) and nothing is saved', async (digits, repeat, error) => {
    const vault = memoryVault();
    const store = await createStore(nodeDb(), vault);
    expect(await store.setCode(digits, repeat)).toEqual({ ok: false, error });
    expect(await vault.get('parentCode')).toBeNull();
  });

  test('saved as v1:salt:hash, never the digits, with a new salt each time', async () => {
    const vault = memoryVault();
    const store = await createStore(nodeDb(), vault);
    await store.setCode(CODE, CODE);
    const first = (await vault.get('parentCode'))!;
    expect(first).toMatch(/^v1:[0-9a-f]{32}:[0-9a-f]{64}$/);
    expect(first).not.toContain(CODE);
    const [, salt, hash] = first.split(':');
    expect(hash).toBe(sha256(salt + CODE));
    await store.setCode(CODE, CODE); // Setup 5 again, before setup is finished: allowed
    expect(await vault.get('parentCode')).not.toBe(first);
  });

  test('after setup, changing it needs a parent; a wrong key or no proof changes nothing', async () => {
    const { store, vault } = await nha();
    const saved = await vault.get('parentCode');
    expect(await store.setCode('1357', '1357')).toEqual({ ok: false, error: 'needs-parent' });
    expect(await store.setCode('1357', '1357', { key: UNKNOWN_TAG })).toEqual({ ok: false, error: 'needs-parent' });
    expect(await vault.get('parentCode')).toBe(saved);
    expect(await store.setCode('1357', '1357', { key: KEY })).toEqual({ ok: true });
    const right = await store.checkCode('1357');
    if (!right.ok) throw new Error('new code refused');
    expect(await store.setCode('9753', '9753', { code: right.proof })).toEqual({ ok: true });
    expect(await store.checkCode('1357')).toEqual({ ok: false, error: 'wrong', left: 4 });
    expect(await store.checkCode('9753')).toMatchObject({ ok: true });
  });

  test('switching Con → Tôi deletes the code; back in Con a new one is made without the old', async () => {
    const { store, vault } = await nha();
    await wrongTimes(store, 2);
    expect(await store.setMode('toi', { key: KEY })).toEqual({ ok: true });
    expect(await vault.get('parentCode')).toBeNull();
    expect(await vault.get('parentCodeTries')).toBeNull();
    expect(await store.codeStatus()).toBe('not-set');
    expect(await store.checkCode(CODE)).toEqual({ ok: false, error: 'not-set' });
    expect(await store.setCode('1357', '1357')).toEqual({ ok: false, error: 'nha-only' });
    expect(await store.setMode('nha')).toEqual({ ok: true });
    expect(await store.setCode('1357', '1357')).toEqual({ ok: true });
    expect(await store.checkCode('1357')).toMatchObject({ ok: true });
  });

  test('on the phone, every Keychain call is readable only while unlocked, on this device only', async () => {
    const SecureStore = require('expo-secure-store');
    const options = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };
    await keychain.set('parentCode', 'v1:x:y');
    await keychain.get('parentCode');
    await keychain.delete('parentCode');
    expect(SecureStore.setItemAsync).toHaveBeenCalledWith('parentCode', 'v1:x:y', options);
    expect(SecureStore.getItemAsync).toHaveBeenCalledWith('parentCode', options);
    expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith('parentCode', options);
  });
});

describe('row 6: no free tries', () => {
  test('the wrong try is saved before the digits are compared', async () => {
    const vault = memoryVault();
    const logged: Vault = {
      ...vault,
      set: async (name, value) => {
        mockLog.push(`save ${name}`);
        return vault.set(name, value);
      },
    };
    const { store } = await nha(logged);
    mockLog.length = 0;
    await store.checkCode(WRONG);
    expect(mockLog).toEqual(['save parentCodeTries', 'hash']);
  });

  test('if the try cannot be saved, the code is never compared and no proof is given', async () => {
    const vault = memoryVault();
    let failing = false;
    const flaky: Vault = { ...vault, set: async (n, v) => (failing ? Promise.reject(new Error('closed')) : vault.set(n, v)) };
    const { store } = await nha(flaky);
    failing = true;
    mockLog.length = 0;
    await expect(store.checkCode(CODE)).rejects.toThrow('closed');
    expect(mockLog).toEqual([]);
  });

  test('six checks at once are counted one by one', async () => {
    const { store } = await nha();
    const results = await Promise.all(Array.from({ length: 6 }, () => store.checkCode(WRONG)));
    expect(results.map((r) => (r.ok ? 'ok' : 'left' in r ? r.left : r.error))).toEqual([4, 3, 2, 1, 'off', 'off']);
  });

  test('an unreadable try count counts as switched off', async () => {
    const { store, vault } = await nha();
    await vault.set('parentCodeTries', 'not json');
    expect(await store.checkCode(CODE)).toEqual(OFF);
    await vault.set('parentCodeTries', JSON.stringify({ wrong: -1 }));
    expect(await store.checkCode(CODE)).toEqual(OFF);
  });
});
