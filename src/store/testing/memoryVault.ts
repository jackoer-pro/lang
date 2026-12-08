// Tests only: the Keychain as a Map. Give two stores the same one to restart Lắng.
import type { Vault } from '../parent-code';

export function memoryVault(): Vault {
  const items = new Map<string, string>();
  return {
    get: async (name) => items.get(name) ?? null,
    set: async (name, value) => void items.set(name, value),
    delete: async (name) => void items.delete(name),
  };
}
