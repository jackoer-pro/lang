# iOS build facts (Screen Time + NFC, no Mac)

Checked 2026-12-03 by a research pass over Apple's docs and forums, Expo's docs and changelog, and library repos.
Confidence is noted where it isn't high.

## Building without a Mac
- **Development signing only:** the Family Controls **Development** entitlement works only with **development** signing, on devices you've registered. Ad hoc, TestFlight and the App Store all need Apple's **Distribution** approval. ([Apple: configuring](https://developer.apple.com/documentation/xcode/configuring-family-controls), [forum 766923](https://developer.apple.com/forums/thread/766923))
- **EAS's default doesn't work:** EAS "internal distribution" signs ad hoc by default, which fails with the Development entitlement. **eas-cli 18.6.0** (2026-04-10) added development profiles with local credentials (`credentialsSource: "local"`, one entry per target). Medium-high confidence: it's in the code and the changelog, but not yet in Expo's docs. ([PR 3496](https://github.com/expo/eas-cli/pull/3496), [local credentials](https://docs.expo.dev/app-signing/local-credentials/))
- **Codemagic** supports `distribution_type: development`, including extension profiles. ([Codemagic signing](https://docs.codemagic.io/yaml-code-signing/signing-ios/))
- **One request per bundle ID**, so four in total: the app, ActivityMonitor, ShieldAction and ShieldConfiguration. ([Apple: requesting](https://developer.apple.com/documentation/familycontrols/requesting-the-family-controls-entitlement))

## Libraries
- **react-native-device-activity** 0.6.1 (2026-02-19):
  - Supported: Expo ≥ 52, RN ≥ 0.76. The example app runs on SDK 52; newer SDKs (up to the current 58) are untested.
  - Custom shield: title, subtitle, icon, two buttons, colours.
  - The config plugin creates the three extension targets.
  - No iOS 18 breakage reported.
  - [npm](https://www.npmjs.com/package/react-native-device-activity), [repo](https://github.com/kingstinct/react-native-device-activity)
- **expo-app-blocker** 0.1.79 (2026-11-19):
  - Supported: Expo ≥ 54.
  - Has the three extensions, a custom shield and **Android support**.
  - It's young (0.1.x).
  - **Its source (read 2026-12-05) holds one block list with one optional schedule**, so it is now the fallback.
- **Neither library sets `denyAppRemoval`** (strict mode); a small patch adds it.
  - [npm](https://www.npmjs.com/package/expo-app-blocker)
- **The shield's buttons can't open the app on iOS 18.** The workaround is a local notification the user taps; `openParentalControlsApp` needs iOS 26.5+. ([issue 60](https://github.com/kingstinct/react-native-device-activity/issues/60))

## NFC on iPhone
- **Reading the UID in the app:** `NFCTagReaderSession` → `NFCMiFareTag.identifier`. Needs the NFC Tag Reading capability and `NFCReaderUsageDescription`, but no Apple approval. The app must be in the foreground. ([Apple](https://developer.apple.com/documentation/corenfc/nfctagreadersession))
- **Background tag reading** (iPhone XS and later) needs:
  - an NDEF **universal link** written to the tag
  - a domain hosting `apple-app-site-association`
  - the user to **tap a notification** before the app runs, every time
  - [Apple](https://developer.apple.com/documentation/corenfc/adding-support-for-background-tag-reading)
- **Toggling without opening the app:** a Shortcuts **NFC personal automation** ("Run Immediately") can call the app's App Intents. The user sets it up once per tag, and the automation can't read the UID. Foqos ships this. ([Foqos](https://github.com/awaseem/foqos))
- **Expo NFC library:** `react-native-nfc-manager` 4.3.0 has an Expo config plugin.

## Escaping a block
- **By design, users can always escape** a self-block (`.individual` authorization). Deleting the app, or turning off its Screen Time access in Settings, clears the restrictions. ([Apple](https://developer.apple.com/documentation/familycontrols/authorizationcenter/requestauthorization(for:)))
- **Apps can make deletion harder** during a session with `denyAppRemoval` ("strict mode"); Brick and Foqos both do.
- **Bug reports (2023, 2025, 2026)** describe shields stuck after uninstalling. Medium confidence on how often this happens. ([forum 802242](https://developer.apple.com/forums/thread/802242))

## How others do it
- **Brick:**
  - You open the app, tap, then scan.
  - 5 emergency unlocks; after that, support resets them in 1–2 business days.
  - Strict mode.
  - Needs iOS 18+.
  - [support](https://support.getbrick.com/en/articles/6572865), [emergency](https://getbrick.com/pages/emergency-unbricks)
- **Foqos:**
  - Scan in the app, a universal link on the tag, and Shortcuts automations.
  - 3 emergency unlocks, refilled every 4 weeks.
  - Optional "prevent app deletion".
  - [support](https://www.foqos.app/support.html)
