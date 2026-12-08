#!/usr/bin/env node
// Builds one batch of the key list from the packing read test's CSV (BACKEND_STRUCTURE › The key list).
//
//   npm run keys -- <file.csv> <batch>     → src/keys/batches/<batch>.json   (e.g. 2027-01-pilot)
//   npm run keys -- <file.csv> dev         → src/keys/dev.json              (the 12 test coins)
//
// The CSV has one chip UID per row: a column named "uid", or else the first column. Separators
// in a UID ("04:A2:1B…") are fine. A row that isn't a UID, repeats a row above it, or is already
// in another batch is rejected and listed by line number: read that drop again. The rest are
// written. Exit 0: all written; 1: some rejected; 2: nothing written (wrong command or file).
// UIDs are hashed exactly as the app does (src/native/keyHash.ts); raw UIDs are never written.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const PREFIX = 'lang-keys-v1:';
const keysDir = process.env.KEYS_DIR ?? join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'keys');

/** Same rule as normalizeUid in src/native/keyHash.ts. */
export function normalizeUid(raw) {
  const hex = String(raw).replace(/[\s:-]/g, '').toUpperCase();
  if (!/^[0-9A-F]+$/.test(hex) || hex.length % 2 !== 0 || hex.length < 8 || hex.length > 20) return null;
  return hex;
}

export const hashUid = (uid) => createHash('sha256').update(PREFIX + uid).digest('hex');

function cells(line) {
  return line.split(/[,;\t]/).map((c) => c.trim().replace(/^"(.*)"$/, '$1').trim());
}

function fail(message) {
  console.error(message);
  process.exit(2);
}

function main([csvPath, name]) {
  if (!csvPath || !name) fail('Usage: npm run keys -- <file.csv> <batch name, e.g. 2027-01-pilot | dev>');
  if (name !== 'dev' && !/^[a-z0-9][a-z0-9-]{2,40}$/.test(name)) fail(`Batch name "${name}": use lowercase letters, digits and -, e.g. 2027-01-pilot`);
  if (!existsSync(csvPath)) fail(`No file ${csvPath}`);

  const out = name === 'dev' ? join(keysDir, 'dev.json') : join(keysDir, 'batches', `${name}.json`);
  const batchesDir = join(keysDir, 'batches');

  // Keys already in the other batch files (and the test coins), so a chip can't be in two.
  const elsewhere = new Map();
  const others = existsSync(batchesDir) ? readdirSync(batchesDir).filter((f) => f.endsWith('.json')).map((f) => join(batchesDir, f)) : [];
  for (const file of [...others, join(keysDir, 'dev.json')]) {
    if (file === out || !existsSync(file)) continue;
    const shown = relative(keysDir, file).split(sep).join('/'); // batches/x.json on Windows too
    for (const e of JSON.parse(readFileSync(file, 'utf8')).keys ?? []) elsewhere.set(e.h, shown);
  }

  const lines = readFileSync(csvPath, 'utf8').replace(/^﻿/, '').split(/\r?\n/);
  const headerAt = lines.findIndex((l) => l.trim() && !l.trim().startsWith('#'));
  const header = headerAt >= 0 ? cells(lines[headerAt]) : [];
  const uidColumn = header.findIndex((c) => c.toLowerCase() === 'uid');
  const firstRow = uidColumn >= 0 ? headerAt + 1 : 0;
  const column = Math.max(uidColumn, 0);

  const seen = new Map(); // hash → line number
  const rejected = [];
  for (let i = firstRow; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('#')) continue;
    const n = i + 1;
    const uid = normalizeUid(cells(line)[column] ?? '');
    if (!uid) {
      rejected.push(`line ${n}: not a chip UID`);
      continue;
    }
    const h = hashUid(uid);
    if (seen.has(h)) rejected.push(`line ${n}: repeats line ${seen.get(h)}`);
    else if (elsewhere.has(h)) rejected.push(`line ${n}: already in ${elsewhere.get(h)}`);
    else seen.set(h, n);
  }

  const keys = [...seen.keys()].sort().map((h) => ({ h, k: 'drop' }));
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, `${JSON.stringify({ batch: name, keys }, null, 2)}\n`);
  console.log(`Wrote ${keys.length} keys to ${relative(process.cwd(), out)}`);
  if (rejected.length) {
    console.error(`Rejected ${rejected.length} (read these drops again):\n  ${rejected.join('\n  ')}`);
    process.exit(1);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
