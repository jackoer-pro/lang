// Expo app config. Values come from docs/TECH_STACK.md and docs/FRONTEND_GUIDELINES.md.
// APP_VARIANT is set per build profile in eas.json; "development" adds the test coins' key list.
import type { ConfigContext, ExpoConfig } from 'expo/config';

const variant = process.env.APP_VARIANT === 'development' ? 'development' : 'production';

// Fixed for good once the Family Controls requests go in (grill Q65). The 3 Screen Time
// extensions get `<bundle id>.<target>`, and all 4 share the App Group.
const bundleIdentifier = 'vn.lang.app';
const appGroup = `group.${bundleIdentifier}`;

// Public identifiers, not secrets. scripts/signing-guide.sh fills both in on the owner's laptop
// once Apple enrolment is through; empty until then. (`eas init` can't write into a .ts config.)
const appleTeamId = '';
const easProjectId = '';

export default ({ config }: ConfigContext): ExpoConfig => ({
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
    // Step 4 fills this from src/keys/dev.json. Production builds never contain it (ADR 0002).
    ...(variant === 'development' ? { devKeys: [] as string[] } : {}),
  },
});
