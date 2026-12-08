// Plan step 4, row 1: `npm run keys` builds a batch of the key list from the packing CSV. A bad
// or repeated UID, or one already in another batch, is rejected; the rest are hashed exactly as
// the app hashes them, and no raw UID is written. Runs in a temporary folder, never in src/keys.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const script = join(import.meta.dirname, '../../scripts/keys.mjs');

function run(csv, name, { batches = {} } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'lang-keys-'));
  const keysDir = join(dir, 'keys');
  mkdirSync(join(keysDir, 'batches'), { recursive: true });
  for (const [file, body] of Object.entries(batches)) writeFileSync(join(keysDir, 'batches', file), JSON.stringify(body));
  const csvPath = join(dir, 'coins.csv');
  writeFileSync(csvPath, csv);
  const r = spawnSync(process.execPath, [script, csvPath, name], { env: { ...process.env, KEYS_DIR: keysDir }, encoding: 'utf8' });
  const out = name === 'dev' ? join(keysDir, 'dev.json') : join(keysDir, 'batches', `${name}.json`);
  let written = null;
  try {
    written = readFileSync(out, 'utf8');
  } catch {}
  return { code: r.status, stdout: r.stdout, stderr: r.stderr, written, json: written && JSON.parse(written) };
}

// A made-up chip and its hash, the same test vector as src/native/keyHash.test.ts. gitleaks:allow
const UID = '04A21B3C4D5E80';
const HASH = 'f244e88ad869e6597bb9dcc88d58eea24a7e747549571c91555bd7679b4a2dcd';

test('a bad and a repeated UID are rejected by line; the rest are hashed into JSON', () => {
  const r = run(`uid,note\n04:a2:1b:3c:4d:5e:80,ok\nhello,bad\n${UID},again\n04 11 22 33 44 55 66,ok\n`, 'dev');
  assert.equal(r.code, 1);
  assert.match(r.stderr, /line 3: not a chip UID/);
  assert.match(r.stderr, /line 4: repeats line 2/);
  assert.equal(r.json.batch, 'dev');
  assert.equal(r.json.keys.length, 2);
  assert.deepEqual(
    r.json.keys.find((k) => k.h === HASH),
    { h: HASH, k: 'drop' },
  );
});

test('the file never holds a raw UID, only hashes', () => {
  const r = run(`${UID}\n04112233445566\n`, '2027-01-pilot');
  assert.equal(r.code, 0);
  assert.doesNotMatch(r.written, /04A21B3C4D5E80|04112233445566/i);
  assert.ok(r.json.keys.every((k) => /^[0-9a-f]{64}$/.test(k.h) && k.k === 'drop'));
});

test('a chip already in another batch is rejected, so no chip is in two batches', () => {
  const r = run(`${UID}\n04112233445566\n`, '2027-02-batch2', { batches: { '2027-01-pilot.json': { batch: '2027-01-pilot', keys: [{ h: HASH, k: 'drop' }] } } });
  assert.equal(r.code, 1);
  assert.match(r.stderr, /line 1: already in batches\/2027-01-pilot\.json/);
  assert.equal(r.json.keys.length, 1);
});

test('a wrong command writes nothing', () => {
  assert.equal(run(UID, 'Bad Name!').code, 2);
  assert.equal(run(UID, 'Bad Name!').written, null);
  const r = spawnSync(process.execPath, [script], { encoding: 'utf8' });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Usage/);
});
