// Expo app config. Values come from docs/TECH_STACK.md and docs/FRONTEND_GUIDELINES.md.
// APP_VARIANT is set per build profile in eas.json; "development" adds the test coins' key list.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import type { ConfigContext, ExpoConfig } from 'expo/config';

// `npm start` on the laptop serves the development build, so it is development unless told
// otherwise. An EAS build must say which it is: a production build never gets the test coins.
if (process.env.EAS_BUILD && !process.env.APP_VARIANT) throw new Error('APP_VARIANT is not set for this EAS build');
const variant = process.env.APP_VARIANT === 'production' ? 'production' : 'development';

interface KeyBatch {
  batch: string;
  keys: { h: string; k: string }[];
}

/**
 * Merges the key list's batch files (BACKEND_STRUCTURE › The key list). Throws on a bad entry or
 * a key in two batches, so a bad file stops the build. It lives here because Expo's config
 * loader can't import TypeScript files; src/keys/list.test.ts tests it.
 */
export function mergeKeyBatches(batches: readonly KeyBatch[]): { h: string; k: 'drop' }[] {
  const from = new Map<string, string>();
  for (const b of batches) {
    if (!Array.isArray(b?.keys)) throw new Error(`Key batch "${b?.batch}" has no keys array`);
    for (const e of b.keys) {
      if (!/^[0-9a-f]{64}$/.test(String(e?.h)) || e?.k !== 'drop') throw new Error(`Bad entry in key batch "${b.batch}"`);
      if (from.has(e.h)) throw new Error(`A key is in both "${from.get(e.h)}" and "${b.batch}"`);
      from.set(e.h, b.batch);
    }
  }
  return [...from.keys()].sort().map((h) => ({ h, k: 'drop' }));
}

/** Every batch in src/keys/batches/, plus the 12 test coins (src/keys/dev.json) in development only. */
export function readKeyList(projectRoot: string, withTestCoins: boolean) {
  const dir = join(projectRoot, 'src/keys');
  const read = (file: string) => JSON.parse(readFileSync(file, 'utf8')) as KeyBatch;
  const batches = readdirSync(join(dir, 'batches'))
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => read(join(dir, 'batches', f)));
  if (withTestCoins && existsSync(join(dir, 'dev.json'))) batches.push(read(join(dir, 'dev.json')));
  return mergeKeyBatches(batches);
}

// Fixed for good once the Family Controls requests go in (grill Q65). The 3 Screen Time
// extensions get `<bundle id>.<target>`, and all 4 share the App Group.
const bundleIdentifier = 'vn.lang.app';
const appGroup = `group.${bundleIdentifier}`;

// Public identifiers, not secrets. scripts/signing-guide.sh fills both in on the owner's laptop
// once Apple enrolment is through; empty until then. (`eas init` can't write into a .ts config.)
const appleTeamId = '';
const easProjectId = '';

export default ({ config, projectRoot }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Lắng',
  slug: 'lang',
  scheme: 'lang',
  version: '1.0.0',
  orientation: 'portrait',
  // v1 is light only (FRONTEND_GUIDELINES › Tokens).
  userInterfaceStyle: 'light',
  backgroundColor: '#F1ECE4',
  ios: {
    // iPhone only: iPad has no NFC (FRONTEND_GUIDELINES › Layout).
    supportsTablet: false,
    bundleIdentifier,
    ...(appleTeamId ? { appleTeamId } : {}),
    config: { usesNonExemptEncryption: false },
  },
  web: { output: 'single', bundler: 'metro' },
  plugins: [
    'expo-router',
    ['expo-splash-screen', { backgroundColor: '#F1ECE4' }],
    // iOS 16.4: Expo SDK 58's floor, above FamilyControls `.individual`'s 16.0 (TECH_STACK › Dev build).
    ['expo-build-properties', { ios: { deploymentTarget: '16.4' } }],
    // Local notifications only (reminders, and the block screen's "Mở Lắng"). Without this the
    // plugin adds the push entitlement, which would need a Push capability on the App ID.
    ['expo-notifications', { enableRemoteNotifications: false }],
    // Screen Time: the app plus 3 extensions (monitor, shield action, shield configuration).
    ['react-native-device-activity', { appGroup }],
    // NFC: reads a drop's chip ID with NFCTagReaderSession. No NDEF: nothing is written on keys.
    [
      'react-native-nfc-manager',
      {
        nfcPermission: 'Lắng đọc giọt nước khi bạn chạm nó vào iPhone, để bắt đầu hoặc kết thúc lúc lắng.',
        includeNdefEntitlement: false,
      },
    ],
  ],
  extra: {
    variant,
    ...(easProjectId ? { eas: { projectId: easProjectId } } : {}),
    // Hashed chip IDs only (ADR 0002). Production builds never contain the test coins.
    keyList: readKeyList(projectRoot, variant === 'development'),
  },
});
