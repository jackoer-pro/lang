// Plan step 4, rows 2 and 3 (ADR 0002; APP_FLOW › Any scan, rule 4; BACKEND_STRUCTURE › Validation).
// Only a chip on Lắng's list pairs; the test coins exist only in development builds; at most 2
// keys, never fewer than 1; and in Nhà no key changes without a parent.
import { createKeyring, keyChangeMessage, scanMessage } from '../../src/keys/keyring';
import { toKeyList } from '../../src/keys/list';
import { issueCodeProof } from '../../src/store/proofs';
import { createStore, type Store } from '../../src/store/store';
import { memoryVault } from '../../src/store/testing/memoryVault';
import { nodeDb } from '../../src/store/testing/nodeDb';

// SHA-256("lang-keys-v1:" + UID) for made-up chips, as scripts/keys.mjs writes them. gitleaks:allow
const hashOf = (uid: string) => require('crypto').createHash('sha256').update(`lang-keys-v1:${uid}`).digest('hex') as string;
const DROP_1 = hashOf('04000000000001');
const DROP_2 = hashOf('04000000000002');
const DROP_3 = hashOf('04000000000003');
const STICKER = hashOf('04AABBCCDDEEFF'); // a 5k NFC sticker: a real UID, not on the list
const TEST_COIN = hashOf('04C0C0C0C0C001');

/** The app's config, built by app.config.ts from a key folder with one batch and the test coins. */
function configKeyList(variant: 'development' | 'production'): unknown {
  const { mkdtempSync, mkdirSync, writeFileSync } = require('fs');
  const { join } = require('path');
  const root = mkdtempSync(join(require('os').tmpdir(), 'lang-app-'));
  mkdirSync(join(root, 'src/keys/batches'), { recursive: true });
  const batch = (name: string, hashes: string[]) => ({ batch: name, keys: hashes.map((h) => ({ h, k: 'drop' })) });
  writeFileSync(join(root, 'src/keys/batches/2027-01-pilot.json'), JSON.stringify(batch('2027-01-pilot', [DROP_1, DROP_2, DROP_3])));
  writeFileSync(join(root, 'src/keys/dev.json'), JSON.stringify(batch('dev', [TEST_COIN])));
  let config: { extra: { keyList: unknown } } | undefined;
  const before = process.env.APP_VARIANT;
  process.env.APP_VARIANT = variant;
  jest.isolateModules(() => {
    config = require('../../app.config').default({ config: {}, projectRoot: root });
  });
  process.env.APP_VARIANT = before;
  return config!.extra.keyList;
}

async function phone(variant: 'development' | 'production' = 'production', mode: 'toi' | 'nha' = 'toi') {
  let t = new Date(2027, 0, 4, 8).getTime();
  const store = await createStore(nodeDb(), memoryVault(), () => t);
  const ring = createKeyring(store, toKeyList(configKeyList(variant)));
  const tick = () => (t += 60_000);
  return { store, ring, tick, setup: async () => store.finishSetup(mode) };
}

const pairedKeys = async (store: Store) => (await store.keys()).map((k) => k.hash);

describe('row 2: only Lắng keys, at most 2', () => {
  test("a sticker's UID is not a Lắng key, for every kind of scan, and can't be paired", async () => {
    const { store, ring } = await phone();
    for (const purpose of ['pair', 'unlock', 'parent'] as const) {
      const result = await ring.classify(STICKER, purpose);
      expect(result).toEqual({ status: 'not-lang' });
      expect(scanMessage(result, purpose)).toBe('Đây không phải chìa Lắng. Nếu bạn vừa mua giọt Lắng mới, hãy cập nhật ứng dụng.');
    }
    expect(await ring.pair({ hash: STICKER, kind: 'drop' })).toEqual({ ok: false, error: 'not-lang' });
    expect(await ring.classify(null, 'pair')).toEqual({ status: 'not-lang' }); // an ID that isn't a UID
    expect(await pairedKeys(store)).toEqual([]);
  });

  test('a test coin pairs in a development build and is not a Lắng key in a production one', async () => {
    const dev = await phone('development');
    expect(await dev.ring.classify(TEST_COIN, 'pair')).toMatchObject({ status: 'not-paired' });
    expect(await dev.ring.pair({ hash: TEST_COIN, kind: 'drop' })).toEqual({ ok: true });

    const prod = await phone('production');
    expect(toKeyList(configKeyList('production')).has(TEST_COIN)).toBe(false);
    expect(await prod.ring.classify(TEST_COIN, 'pair')).toEqual({ status: 'not-lang' });
    expect(await prod.ring.pair({ hash: TEST_COIN, kind: 'drop' })).toEqual({ ok: false, error: 'not-lang' });
  });

  test('a paired test coin stops working once a production build is installed over it', async () => {
    const db = nodeDb();
    const vault = memoryVault();
    const devStore = await createStore(db, vault);
    await createKeyring(devStore, toKeyList(configKeyList('development'))).pair({ hash: TEST_COIN, kind: 'drop' });
    const prodRing = createKeyring(await createStore(db, vault), toKeyList(configKeyList('production')));
    expect(await prodRing.classify(TEST_COIN, 'unlock')).toEqual({ status: 'not-lang' });
  });

  test('a 3rd key is refused with "Tối đa 2 chìa"; the first two are named in order', async () => {
    const { store, ring } = await phone();
    expect(await ring.pair({ hash: DROP_1, kind: 'drop' })).toEqual({ ok: true });
    expect(await ring.pair({ hash: DROP_2, kind: 'drop' })).toEqual({ ok: true });
    const third = await ring.pair({ hash: DROP_3, kind: 'drop' });
    expect(third).toEqual({ ok: false, error: 'max-keys' });
    expect(keyChangeMessage('max-keys')).toBe('Tối đa 2 chìa');
    expect((await store.keys()).map((k) => k.name)).toEqual(['Giọt nước', 'Giọt nước 2']);
  });
});

describe('row 3: pairing twice, and the last key', () => {
  test('scanning a paired key to pair it again: "Chìa này đã được ghép rồi", nothing changes', async () => {
    const { store, ring } = await phone();
    await ring.pair({ hash: DROP_1, kind: 'drop' });
    const again = await ring.classify(DROP_1, 'pair');
    expect(again).toEqual({ status: 'already-paired', key: { hash: DROP_1, kind: 'drop' } });
    expect(scanMessage(again, 'pair')).toBe('Chìa này đã được ghép rồi');
    expect(await ring.pair({ hash: DROP_1, kind: 'drop' })).toEqual({ ok: false, error: 'already-paired' });
    expect(await pairedKeys(store)).toEqual([DROP_1]);
  });

  test('removing the last key is refused; with two, one can go, and a new one takes its name', async () => {
    const { store, ring } = await phone();
    await ring.pair({ hash: DROP_1, kind: 'drop' });
    const [only] = await store.keys();
    expect(await ring.remove(only!.id)).toEqual({ ok: false, error: 'last-key' });
    await ring.pair({ hash: DROP_2, kind: 'drop' });
    expect(await ring.remove(only!.id)).toEqual({ ok: true });
    await ring.pair({ hash: DROP_3, kind: 'drop' });
    expect((await store.keys()).map((k) => [k.hash, k.name])).toEqual([
      [DROP_2, 'Giọt nước 2'],
      [DROP_3, 'Giọt nước'],
    ]);
  });

  test('a known Lắng key that is not paired here: "Chìa này chưa được ghép với máy"', async () => {
    const { ring } = await phone();
    await ring.pair({ hash: DROP_1, kind: 'drop' });
    const other = await ring.classify(DROP_2, 'unlock');
    expect(other).toEqual({ status: 'not-paired', key: { hash: DROP_2, kind: 'drop' } });
    expect(scanMessage(other, 'unlock')).toBe('Chìa này chưa được ghép với máy');
    expect(await ring.classify(DROP_1, 'unlock')).toMatchObject({ status: 'paired' });
  });
});

describe('keys change only when nothing is blocked, and in Nhà only with a parent', () => {
  test('during a block: no pairing, no removing ("Chỉ sửa được khi không đang lắng")', async () => {
    const { store, ring, setup } = await phone();
    await ring.pair({ hash: DROP_1, kind: 'drop' });
    await ring.pair({ hash: DROP_2, kind: 'drop' });
    await setup();
    await store.startSession(null);
    const [first] = await store.keys();
    expect(await ring.remove(first!.id)).toEqual({ ok: false, error: 'blocked' });
    expect(keyChangeMessage('blocked')).toBe('Chỉ sửa được khi không đang lắng');
    expect(await pairedKeys(store)).toEqual([DROP_1, DROP_2]);
  });

  test("Nhà: the first key pairs during setup; after that, only with a parent's key or the code", async () => {
    const { store, ring, setup } = await phone('production', 'nha');
    expect(await ring.pair({ hash: DROP_1, kind: 'drop' })).toEqual({ ok: true }); // Setup 3
    await setup();
    expect(await ring.pair({ hash: DROP_2, kind: 'drop' })).toEqual({ ok: false, error: 'needs-parent' });
    expect(await ring.pair({ hash: DROP_2, kind: 'drop' }, { key: STICKER })).toEqual({ ok: false, error: 'needs-parent' });
    expect(await pairedKeys(store)).toEqual([DROP_1]);
    expect(await ring.pair({ hash: DROP_2, kind: 'drop' }, { key: DROP_1 })).toEqual({ ok: true });

    const second = (await store.keys())[1]!;
    expect(await ring.remove(second.id)).toEqual({ ok: false, error: 'needs-parent' });
    expect(await ring.remove(second.id, { code: issueCodeProof() })).toEqual({ ok: true });
    expect(await pairedKeys(store)).toEqual([DROP_1]);
  });
});

describe('the key list itself', () => {
  test('anything in the config that is not a hash and a known kind is left out', () => {
    const list = toKeyList([{ h: DROP_1, k: 'drop' }, { h: 'abc', k: 'drop' }, { h: DROP_2, k: 'card' }, null, 'x']);
    expect([...list.keys()]).toEqual([DROP_1]);
    expect(toKeyList(undefined).size).toBe(0);
  });

  test('a bad batch file or a chip in two batches stops the build', () => {
    const { mergeKeyBatches } = require('../../app.config');
    expect(() => mergeKeyBatches([{ batch: 'a', keys: [{ h: 'nothex', k: 'drop' }] }])).toThrow('Bad entry');
    expect(() =>
      mergeKeyBatches([
        { batch: 'a', keys: [{ h: DROP_1, k: 'drop' }] },
        { batch: 'b', keys: [{ h: DROP_1, k: 'drop' }] },
      ]),
    ).toThrow('A key is in both "a" and "b"');
  });

  test("the repo's own key files are valid", () => {
    const { readKeyList } = require('../../app.config');
    expect(() => readKeyList(process.cwd(), true)).not.toThrow(); // Jest runs from the repo root
  });
});
