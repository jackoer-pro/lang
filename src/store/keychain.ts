// The phone's Keychain for the Mã bố mẹ (BACKEND_STRUCTURE › The Keychain): readable only while
// the phone is unlocked, never copied to a backup or another device. Items outlive deleting the
// app, so the store clears them when it makes a new lang.db.
import * as SecureStore from 'expo-secure-store';

import type { Vault } from './parent-code';

const options = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };

export const keychain: Vault = {
  get: (name) => SecureStore.getItemAsync(name, options),
  set: (name, value) => SecureStore.setItemAsync(name, value, options),
  delete: (name) => SecureStore.deleteItemAsync(name, options),
};
