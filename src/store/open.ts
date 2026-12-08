// Opens lang.db on the phone, once per launch. Screens use the store from here (step 7 on).
import { openDatabaseAsync } from 'expo-sqlite';

import type { Db } from './db';
import { keychain } from './keychain';
import { createStore, type Store } from './store';

let opening: Promise<Store> | null = null;

export function openStore(): Promise<Store> {
  opening ??= (async () => {
    const db: Db = await openDatabaseAsync('lang.db'); // also checks expo-sqlite still fits Db
    return createStore(db, keychain);
  })();
  return opening;
}
