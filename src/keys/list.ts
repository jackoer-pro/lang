// The list of Lắng keys inside the app: hashed chip IDs, merged from the batch files at build
// time by app.config.ts (`extra.keyList`). Development builds add the 12 test coins (ADR 0002).
import Constants from 'expo-constants';

import type { KeyKind } from '@/native/keys.types';

export type KeyList = ReadonlyMap<string, KeyKind>;

/** Builds the list from config entries, skipping anything that isn't a hash and a kind we know. */
export function toKeyList(entries: unknown): KeyList {
  const list = new Map<string, KeyKind>();
  if (!Array.isArray(entries)) return list;
  for (const e of entries) {
    if (/^[0-9a-f]{64}$/.test(String(e?.h)) && e?.k === 'drop') list.set(e.h, 'drop');
  }
  return list;
}

let cached: KeyList | null = null;

export function appKeyList(): KeyList {
  cached ??= toKeyList(Constants.expoConfig?.extra?.keyList);
  return cached;
}
