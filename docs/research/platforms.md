# iPhone vs Android: can we build it, and how to test (2026-12-03)

## Who uses what in Vietnam
- All users: Android ~60%, iOS ~39% of mobile web traffic (June 2026). Apple is the largest single brand (~39%), ahead of Samsung (~21%) and Oppo (~17%) ([StatCounter](https://gs.statcounter.com/os-market-share/mobile/viet-nam), [StatCounter vendors](https://gs.statcounter.com/vendor-market-share/mobile-device/viet-nam)).
- Young and higher-income people favour iPhone; Samsung skews 30+ ([Q&Me](https://qandme.net/en/report/Smartphone-brand-image-in-Vietnam.html), [Vietcetera](https://vietcetera.com/amp/en/apple-is-the-most-popular-smartphone-brand-in-vietnam-here-are-5-reasons)). No 2025–26 survey by age found.
- **Decision:** build for both. Ask "iPhone or Android?" in the pre-order form to measure our own buyers.

## One app, two blocking engines
- The screens (picker, challenges, settings) can be one shared codebase (React Native/Expo or Flutter; chosen in Phase 3).
- The blocking engine cannot be shared:
  - **iPhone:** Apple's Screen Time API (FamilyControls, ManagedSettings, DeviceActivity). Apple enforces the block, even when our app is closed. Needs Apple's Family Controls entitlement; the app and each extension are approved separately.
  - **Android:** an Accessibility Service watches which app is on screen and covers it with our block screen. Our app enforces the block, so phone makers that kill background apps can break it.
- Existing open-source bridges: [react-native-device-activity](https://npmjs.com/package/react-native-device-activity) (iOS, Expo plugin), [expo-app-blocker](https://www.jsdelivr.com/package/npm/expo-app-blocker) (iOS + Android usage stats). Foqos (iOS, MIT) and TapBlok (Android) are working references.

## Where each part can be tested
| | Android | iPhone |
| --- | --- | --- |
| Build | In this cloud session (Linux) | Needs macOS: the user's Mac or a cloud build service |
| Emulator / simulator | Screens only. No NFC | Screens only. Screen Time API and NFC don't work reliably in the simulator ([Apple forums](https://developer.apple.com/forums/thread/732949)) |
| Real phone | Required for NFC and blocking | Required. Needs the paid Apple Developer account even for testing; free personal teams can't use Family Controls ([Apple forums](https://developer.apple.com/forums/thread/803362)) |
| Beta testers | Play Console internal testing. Sideloaded APKs can't turn on Accessibility on Android 13+ without extra steps ([Google](https://support.google.com/android/answer/12623953?hl=en), [Android Authority](https://androidauthority.com/android-15-restricted-settings-sideloading-3481098)) | TestFlight only after Apple approves the distribution entitlement for the app and every extension ([Apple docs](https://developer.apple.com/documentation/xcode/configuring-family-controls.md)) |

## Odds
| Risk | Status | How we handle it |
| --- | --- | --- |
| Blocking allowed on Google Play | Verified: Brick's own Android app uses Accessibility Service and is on Play ([Play listing](https://play.google.com/store/apps/details?id=com.brickllc.brick&hl=en_US)) | Fill the Play Accessibility declaration; show a clear disclosure screen |
| Blocking possible on iPhone | Verified: Brick and Foqos do it | Apply for the entitlement on day 1 |
| Apple approval delay | Unknown; developers report weeks | Apply early; Android can launch first if needed |
| Oppo / Xiaomi kill the blocker | Unknown | Test in the spike on real Oppo/Xiaomi phones |
| Budget Android phones without NFC | Verified: some models and variants lack NFC (e.g. Redmi has NFC and non-NFC versions) ([Hoàng Hà](https://hoanghamobile.com/tin-tuc/dien-thoai-ho-tro-nfc/), [Điện Máy Xanh](https://www.dienmayxanh.com/kinh-nghiem-hay/dien-thoai-co-ho-tro-nfc-1572748)) | Print a QR code on the tag as a fallback |
| User turns the permission off in Settings | Verified: possible on both platforms, same as Brick | Add friction (delay, confirmation). Kid mode on iPhone can use Family Sharing, which the child can't turn off |
| Students will pay | Unknown | 4-week pre-order test |

## Technical spike (before building the real app)
Throwaway prototype, 1–2 weeks, run alongside the pre-order test. Pass criteria:
- **Android:** tap tag → TikTok blocked within 1 second; still blocked after 24 hours on an Oppo or Xiaomi phone; QR fallback works.
- **iPhone:** scan tag → chosen apps shielded; still shielded after a restart; block screen shows our brand.
- If either fails and can't be fixed, launch on the platform that passes first.
