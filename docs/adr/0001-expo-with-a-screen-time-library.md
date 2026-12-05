# Expo app with a ready-made Screen Time library, chosen by the iPhone spike

Lắng is one Expo (React Native, TypeScript) app, built with EAS development signing because there is no Mac. Blocking comes from an existing library: `react-native-device-activity` is tried first and `expo-app-blocker` is the fallback. The spike on the user's iPhone 13 (12-07 → 12-14) picks one, testing schedule timing first. A small patch adds strict mode (`denyAppRemoval`) to whichever wins. Everything stays on the phone: no server and no account. Decided by the user at the Phase 3 gate, 2026-12-05.

**Order swapped at the gate (2026-12-05, user's yes).** Reading both libraries' source showed that `expo-app-blocker` 0.1.79 holds one block list with one optional schedule, while Lắng needs 3 schedules plus timed sessions; `react-native-device-activity` runs many monitors with actions inside the extension. Neither sets `denyAppRemoval`, hence the patch ([TECH_STACK](../TECH_STACK.md#the-spike-12-07--12-14-settles)).

## Considered Options
- **Expo with our own Swift module for Screen Time:** full control, but Swift without a Mac means every test is a cloud build. This is the fallback if both libraries fail the spike; the screens stay the same.
- **A fully native Swift app:** the most direct use of Apple's APIs, but impossible to work on without a Mac, and Android would need a second app.

## Consequences
- The chosen library decides how the block list is stored, so switching libraries later needs a migration.
- Both libraries are young (0.1.x and 0.6.x). A bug inside one means a patch or a fork, not a support ticket.
