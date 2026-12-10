# Tech stack

Lắng v1: one Expo app for iPhone ([ADR 0001](adr/0001-expo-with-a-screen-time-library.md)) and a static pre-order site. No server, no database, no account ([PRD](PRD.md) §5, §7). Versions were checked on npm on 2026-12-05 against Expo SDK 58's `bundledNativeModules.json`.

## Choices
| Layer | Choice | Exact version | Why |
| --- | --- | --- | --- |
| Runtime | Node | 22.23.5 | What this container runs and EAS uses (`.nvmrc`, `eas.json`). Expo 58 supports 22, 24 and 26 |
| Language | TypeScript + `@types/react` | 6.0.3 + 19.3.3 | The SDK 58 template's versions. The React types are type-only (no code ships); listed in step 1, where they were missing from this table |
| Framework | Expo SDK 58: `expo` | 58.1.1 | Builds an iPhone app on EAS without a Mac |
| | `react-native` / `react` | 0.88.1 / 19.3.0 | Pinned by SDK 58 |
| Navigation | `expo-router` | 58.0.34 | File routes match the routes in [APP_FLOW](APP_FLOW.md#screens); sheets use native form sheets |
| | `react-native-screens` / `react-native-safe-area-context` | 4.30.1 / 5.11.1 | Required by expo-router |
| **Screen Time** | `react-native-device-activity` (**tried first**) | 0.6.1 | Many schedules (up to 20 monitors), actions that run in the extension while Lắng is closed, notifications from the shield. Untested on SDK 58: the spike decides |
| | `expo-app-blocker` (fallback) | 0.1.79 | Expo ≥ 54 and Android, but **one** block list with **one** optional schedule (source read 2026-12-05). Lắng needs 3 schedules plus timed sessions |
| | Strict mode patch | `patch-package` 8.0.1 | **Neither library sets `denyAppRemoval`** (searched both sources). `patches/react-native-device-activity+0.6.1.patch`, applied on every install: one line in `updateBlock` turns "deny app removal" on while anything is shielded and clears it otherwise (the app and all 3 extensions share that file), and the extensions target iOS 16.4 instead of the target plugin's 18.0. Tested in the spike |
| NFC | `react-native-nfc-manager` | 4.3.0 | Reads the chip UID (`NFCTagReaderSession`), has a config plugin, no Apple approval |
| Local data | `expo-sqlite` | 58.0.18 | Keys, sessions, schedules and settings ([BACKEND_STRUCTURE](BACKEND_STRUCTURE.md)). Plain SQL, no ORM |
| Secrets on the phone | `expo-secure-store` | 58.0.3 | The Mã bố mẹ hash and its wrong-try counter, in the Keychain |
| Hashing | `expo-crypto` | 58.0.9 | SHA-256 for chip IDs and the parent code |
| Notifications | `expo-notifications` | 58.1.11 | Local only: the "Mở Lắng" notification opens the scan. No push: `enableRemoteNotifications: false` in `app.config.ts`, so the app has no push entitlement and the App ID needs no Push capability |
| Feel | `expo-haptics` | 58.0.8 | A vibration when a key is read |
| Share image | `react-native-view-shot` + `expo-sharing` | 6.1.1 + 58.0.24 | Draws the 9:16 image on the phone and opens the iOS share sheet |
| Drawing | `react-native-svg` | 15.16.0 | The drop, the ripple, the brush wordmark, tab icons and the 7-day chart. No chart or icon library |
| Fonts | `expo-font` + `@expo-google-fonts/lora` + `@expo-google-fonts/be-vietnam-pro` | 58.0.12 + 0.4.2 + 0.4.1 | Embedded at build time; see [FRONTEND_GUIDELINES](FRONTEND_GUIDELINES.md) |
| Help screen | `expo-device` + `expo-application` + `expo-clipboard` | 58.0.5 + 58.1.2 + 58.0.4 | "iPhone 13 · iOS 18.2 · Lắng 1.0" and "Sao chép" |
| App shell | `expo-status-bar`, `expo-splash-screen`, `expo-system-ui`, `expo-constants`, `expo-linking`, `expo-localization` | 58.0.5, 58.0.15, 58.0.7, 58.0.16, 58.0.17, 58.0.5 | Template basics; `expo-linking` handles `lang://` from the notification |
| Dev build | `expo-dev-client` + `expo-build-properties` | 58.0.22 + 58.0.12 | Development builds; sets iOS **16.4** as the minimum: Expo SDK 58 refuses anything lower (found in step 1; FamilyControls `.individual` needs 16.0). Every iPhone that runs iOS 16 can update to 16.7 |
| Builds | EAS CLI | 28.1.1 | `development` profile with `credentialsSource: "local"` (needs ≥ 18.6.0). Codemagic is the backup |
| Screen previews | `react-native-web` + `react-dom` + `@expo/metro-runtime` | 0.21.4 + 19.3.0 + 58.0.18 | Renders our screens in a browser so the cloud session can screenshot them at 390 × 844 against the boards. Screen Time and NFC are stubbed there. Not part of the iPhone bundle |
| Testing | `jest` + `jest-expo` + `@testing-library/react-native` + `test-renderer` + `@types/jest` | 30.5.2 + 58.0.16 + 14.1.1 + 1.3.0 + 30.0.0 | Unit tests for the rules (streak, emergency refill, schedule overlap, code lockout) and screen tests |
| Lint | `eslint` + `eslint-config-expo` | 9.39.5 + 58.0.4 | ESLint 10 is out, but the React and import plugins in `eslint-config-expo` accept only up to 9 |
| Security checks | gitleaks + Semgrep + `node:test` | 8.30.1 + 1.188.0 + built in | Secret scan before commit and in CI, static analysis, abuse tests ([security README](security/README.md)). CI actions pinned by SHA: `actions/checkout` v7.0.1, `actions/setup-node` v7.2.0 |
| Site hosting | Cloudflare Pages | – | Free, and shops are allowed. `site/` is plain HTML with no build step |
| Pre-orders | Google Form → Google Sheet, VietQR deposit | – | No database of our own |

**Template packages we drop:** `react-native-reanimated`, `react-native-worklets`, `react-native-gesture-handler`, `expo-image`, `expo-symbols`, `expo-glass-effect`, `@expo/ui` and `expo-web-browser`. Nothing on the boards needs them; React Native's built-in `Animated` covers the ripple.

## The spike (12-07 → 12-14) settles
1. Which Screen Time library builds on SDK 58 with EAS development signing.
2. Schedules start and end on time with Lắng closed, including overnight ones.
3. 3 schedules × chosen days fit Apple's limit of 20 monitored activities (likely one daily monitor per schedule that skips the other days).
4. The strict-mode patch blocks deleting Lắng during a block and lifts at its end.
5. The NFC read of a drop and a card in a sleeve.

Then this table drops the losing library, and ADR 0001 gets a line saying which one won.

## Rules
- **Installed when used:** step 1 installed the app shell (navigation, fonts, SVG, previews, tests, lint). The Screen Time library, NFC and `patch-package` come with the spike (step 2), and each other row with the step that first uses it, at the version above.
- **One override:** the Screen Time library's build-time plist tools pull `@xmldom/xmldom` 0.7.13 (a high advisory). `package.json` `overrides` lifts it to 0.8.15, the version Expo itself uses; prebuild still works. Remove it when the library updates.
- **Jest stand-ins:** `jest.setup.ts` stands in for the NFC library (it throws at import without its native side) and for `expo-notifications`. The Screen Time library needs none: it returns safe defaults. A test that needs more mocks the library itself.
- **Signing stays on the laptop:** the private key, the `.p12` (3DES + SHA-1 so macOS imports it), the 4 profiles and `credentials.json` live only in gitignored `certs/` and `credentials.json`. The certificate goes under `distributionCertificate` even for development: eas-cli 28.1.1 reads that key for every profile type and accepts Development profiles for `distribution: internal` (read in its source). `.gitattributes` keeps `*.sh` at LF so Git Bash can run them.
- **Generated, not committed:** `ios/` and the extension sources in `targets/`, both rebuilt from the patched library at every prebuild (locally or on EAS).
- No dependency that isn't listed here. Adding one means updating this file first, with the user's OK.
- Versions are exact in `package.json` (no `^`, `~` or `latest`), and `package-lock.json` is committed. `npx expo install --check` must pass. CI runs it with `EXPO_OFFLINE=1`, against the installed `expo` package's own list, so Expo's newer patches come through Dependabot after its 7-day wait instead of turning CI red the day they come out (PR #26, 2026-12-10).
- Upgrade the Expo SDK only as a planned step, never inside a feature.
- Screen Time and NFC calls go through our own two modules (`src/native/blocking.ts`, `src/native/keys.ts`), so the library can change without touching screens.

## Not allowed
- **A server, database, account or cloud sync** for the app (PRD §7). This includes Firebase, Supabase, Cloudflare Workers/D1 and Vercel functions.
- **Vercel** for the site: the free plan is for non-commercial use only.
- **Analytics, crash reporting or ads SDKs** (Sentry, Firebase Analytics, Amplitude…): the app sends nothing off the phone. Bugs come in through Zalo with the copied device line.
- **Push notifications** and remote config.
- **Expo Go:** the Screen Time and NFC libraries need a development build.
- **State libraries** (Redux, Zustand…) and **date libraries**: React state plus SQLite and the built-in `Intl` (`vi-VN`) are enough.

## Environment variables
| Name | What it's for | Where it's set | Secret? |
| --- | --- | --- | --- |
| `APP_VARIANT` | `development` adds the 12 test coins to the key list (`app.config.ts` → `extra.keyList`); `production` leaves them out. Unset means `development` on the laptop (`npm start` serves only the development build) and stops an EAS build | `eas.json` build profile | No |
| `EXPO_TOKEN` | Only if a CI job runs EAS builds | CI secrets, never the repo | Yes |

Nothing secret lives in the app: the salt for hashing chip IDs is in the binary and anyone can read it (it only keeps raw IDs out of the app). `credentials.json`, `*.p12`, `*.mobileprovision` and `certs/` are in `.gitignore`.

## Scripts
| Command | What it does |
| --- | --- |
| `npm start` | `expo start --dev-client`: the dev server for the development build on the iPhone |
| `npm run web` | `expo start --web`: screen previews in a browser (stubs for Screen Time and NFC) |
| `npm test` | `jest` with the `jest-expo` preset |
| `npm run lint` | `expo lint` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run build:dev` | `npx eas-cli@28.1.1 build --profile development --platform ios`: the exact EAS CLI without adding it to the lockfile |
| `npm run keys -- <uids.csv> <batch \| dev>` | Hashes a batch's chip IDs read at packing into `src/keys/batches/<batch>.json` (`dev`: the test coins, `src/keys/dev.json`). Rejects, by line, a row that isn't a UID, repeats an earlier row or is in another batch, and writes the rest. Exit 0 all written, 1 some rejected, 2 nothing written |
| `node --test "tests/security/**/*.test.mjs"` | The abuse tests (also in CI) |
| `bash scripts/signing-guide.sh` | On the owner's Windows laptop (Git Bash): Apple enrolment → App Group, 4 App IDs, the 4 Family Controls requests, the iPhone, the key and `.p12`, 4 development profiles, `credentials.json`, the two public IDs into `app.config.ts`, then `npm run build:dev`. `--dry-run` shows every stage; `--self-test` checks its file steps (also in `tests/security/`) |
| `node scripts/site-csp.mjs` | Rewrites `site/_headers` after the site's inline script or style changes |
| site | No build: Cloudflare Pages serves `site/` and its `_headers` from the main branch |
