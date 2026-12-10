# Implementation plan

**Approved by the user 2026-12-05.** Thin steps that each work end to end, in build order, from 2026-12-06 to the pilot boxes shipping in late February 2027. Dates follow the [launch plan](launch-plan.md) and [launch steps](launch-steps.md) (B1–B10, tests T1–T11).

- **Who:** "Me" is Claude in a cloud session: code, tests, web previews, docs. "You" is the owner: the Apple account, the iPhone, installing builds, hardware.
- **Every step:** read only the sections it names (CLAUDE.md), build test-first, then verify each expected result with evidence (`expect`). Tick the step and add a line to `flow-log.md`.
- **Standing results for every step:** CI's `security` and `app` jobs pass; `npm run typecheck`, `npm run lint` and `npm test` pass; no new dependency outside TECH_STACK; web previews of changed screens at 375, 390 and 430 wide.

## Step 1: Walking skeleton
- **When / who:** 12-06 → 12-07 · Me
- **Depends on:** nothing
- **Uses:** TECH_STACK (Choices, Rules, Scripts), APP_FLOW (Screens: routes), FRONTEND_GUIDELINES (Tokens)
- **Builds:**
  - The Expo SDK 58 app at the exact versions, without the template packages we drop.
  - `expo-router` routes for every screen as placeholders, the 4 tabs, `src/ui/tokens.ts` and the fonts.
  - `src/native/blocking.ts` and `src/native/keys.ts` with web stubs.
  - An `app` CI job, and Dependabot for npm.
- **Expected results:**

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | `npm ci` on a clean checkout | Installs; `npx expo install --check` reports nothing to fix | Command output | ✅ A clean copy of the staged files: "added 1369 packages", "Dependencies are up to date"; `npm audit --audit-level=high` exit 0 (22 moderate, all inside Expo and Jest tooling) |
| 2 | `npm run web`, open `/lang` at 390 × 844 | The Lắng tab placeholder with the 4-tab bar in Lora and Be Vietnam Pro | Playwright screenshot | ✅ Title in `Lora_600SemiBold` 30px; tabs in Be Vietnam Pro, Lắng selected; tab bar 58 tall on `surface`, matching the board's icons and weights side by side. 7 routes at 390 × 844 and 2 at 375 × 667 and 430 × 932: no sideways scroll, 0 console errors |
| 3 | A push | CI `app` (typecheck, lint, jest) and `security` pass; `repo-hygiene` runs its npm test instead of skipping it | CI run, test output | ✅ GitHub runs on 850f67f: `app` success, `security` success (secrets, dependencies-and-abuse-tests, static-analysis) |
| 4 | `package.json` | Every version exact and listed in TECH_STACK | `repo-hygiene.test.mjs` | ✅ The npm test passes (exact versions, lockfile tracked, Dependabot npm). `@types/react` 19.3.3 was missing from TECH_STACK and is now in the TypeScript row |

- **Learned:** Expo SDK 58 refuses an iOS target below **16.4**, so the minimum is 16.4, not 16.0 (TECH_STACK, PRD and launch-steps updated; every iPhone on iOS 16 can update to 16.7). The tabs and the two sheets sit in a `(main)` group so the sheets open over the tabs while setup stays separate; URLs are unchanged.
- **Status:** ✅ 2026-12-05; CI on GitHub ✅ 2026-12-06

## Step 2: iPhone spike (the go / stop for the app)
- **When / who:** 12-07 → 12-14 · You: Apple account, the portal and installing. Me: config, the patch, guides
- **Depends on:** Step 1. Apple Developer enrolment (B1) and the 4 bundle IDs plus the App Group (B2)
- **Uses:** ADR 0001, TECH_STACK (The spike settles), research/ios-build-facts.md, launch-steps B3 and T3–T5
- **Builds:**
  - A step-by-step signing guide (a wizard script) that keeps every certificate on your laptop.
  - The EAS `development` profile with local credentials.
  - `react-native-device-activity` with the strict-mode patch, and `react-native-nfc-manager`.
  - One test screen: read a key, start a block, end it, set one schedule.
- **Expected results:**

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | You run `npm run build:dev` and install it on the iPhone 13 | The app opens; the Screen Time prompt appears and is allowed | Your screen recording | ☐ |
| 2 | Hold a test coin, then a sample drop ("Đọc chìa") | The chip ID is shown within 2 s, 19 of 20 times each | Recording + tally | ☐ |
| 3 | Start a 30-minute block from the test screen, close Lắng, open a blocked app | The custom shield; "Mở Lắng" posts a notification that opens the scan | Recording (T3, T7) | ☐ |
| 4 | During the block, try to delete Lắng | Refused (strict mode); allowed again after the block ends | Recording (T5) | ☐ |
| 5 | A schedule 2 minutes ahead, then one overnight (22:00 → 06:00), with the phone locked | Each starts and ends within ±1 minute | Recording with the clock (T4) | ☐ |
| 6 | 3 schedules on chosen days plus a timed session | All are accepted, under Apple's 20-activity limit | Log output | ☐ |

- **If it fails:** try `expo-app-blocker` the same week. If both fail, the plan B in ADR 0001 (our own Swift module) or a **stop** (PRD §3).
- **When it passes:** ADR 0001 gets a line saying which library won; TECH_STACK drops the other.
- **Prep (12-06, in the cloud):** done and checked in [expect/2026-12-06-spike-prep](expect/2026-12-06-spike-prep.md): both libraries, the strict-mode patch, the entitlements (no push), `/dev/spike`, and `scripts/signing-guide.sh` for 12-07.
- **Status:** ☐ (the 6 iPhone rows are yours, 12-07 → 12-14)

## Step S1: Pre-order site (in parallel with Step 2)
- **When / who:** 12-08 → 12-14 · Me; you check, file the e-commerce notification and set up the Form and the bank
- **Depends on:** **the price decision** (cost model, price options); the hộ kinh doanh certificate (L2) for the tax code
- **Uses:** launch-steps L4–L5 (legal pages, 12 items, consent), launch-plan December rows, security README (CSP)
- **Expected results:**

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | Before the notification is confirmed | "Báo tôi khi mở đặt trước" only, no deposit | Playwright screenshot | ☐ |
| 2 | After it is confirmed | Prices, the Google Form with an unticked consent box, VietQR with the account holder's name to check | Screenshot at 375 and 1440 | ☐ |
| 3 | The terms page | All 12 items of Art. 37(1), downloadable | Checklist against launch-steps | ☐ |
| 4 | `site-headers.test.mjs` | Passes with the new pages and hosts | Test output | ☐ |

- **Status:** ☐

## Step 3: On-phone data and rules
- **When / who:** 12-15 → 12-19 · Me, plus **you write one function** (below)
- **Depends on:** Step 1
- **Uses:** BACKEND_STRUCTURE (Data model, Derived, Validation, Auth and permissions), APP_FLOW (rules 1–5)
- **Builds:** `lang.db` migrations and `store.ts`: focus time per day, goal history, Lòng bền, best streak, emergency refills, schedule validation, the permission table.
- **Your part:** `schedulesOverlap(a, b)`, about 5–10 lines. Two schedules with day masks and start and end minutes, where an overnight one crosses into the next day (Sunday into Monday). It is the trickiest rule.
- **Expected results:**

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | A session 23:30 → 00:30 inside a schedule | 30 minutes on each day, nothing counted twice | `store.test.ts › focus time` | ✅ 3 of 3: 30 and 30 minutes on 5 and 6 January; a running session counts to now; a block ended by Screen Time off counts 0 |
| 2 | Goal changed from 2 to 3 hours today | Yesterday still judged at 2 hours | `store.test.ts › goal history` | ✅ 2 of 2: 150 minutes met on 5 January (goal 120), not met on 6 January (goal 180); goals outside 1–8 whole hours refused |
| 3 | An emergency unlock today / Screen Time switched off | Streak kept / streak ended and one unlock used | `store.test.ts › streak` | ✅ 4 of 4: 4 kept after an unlock; 0 after Screen Time off, best stays 4, unlocks 3 → 1; a missed day; today joins once met |
| 4 | 3 unlocks used on day 1, 10, 20 | 0 left; 1 back on day 29 | `store.test.ts › emergency` | ✅ 2 of 2: 0 left, back 29 January; a 4th refused (`none-left`); 1 left on 29 January 00:00, not at 28 January 23:59 |
| 5 | CN 22:00 → 06:00 against T2 05:00 → 07:00 | Overlap; Lưu disabled with "Trùng giờ với lịch …" | `store.test.ts › overlap` | ✅ "Trùng giờ với lịch Giờ ngủ", save refused, 1 schedule kept; plus `schedulesOverlap` 12 of 12 both ways round (week wrap CN → T2, touching ends, two overnight runs, nearly 24 hours) |
| 6 | Each Nhà action without a key or code | Refused by `store.ts` | `tests/security/permissions.test.ts` | ✅ 46 of 46: 7 Nhà actions refused with no proof, an unknown tag, SQL as a key and a made-up code proof, with every table unchanged; allowed with a key or a right code, which is then spent |

- **Status:** ✅ 2026-12-08: 6 of 6 rows. `schedulesOverlap` was written by me at the user's request (12-08), to turn CI green. Rules settled while building (BACKEND_STRUCTURE): the best streak never goes down; with 0 unlocks left, switching off Screen Time ends the streak without a use; unlocks return at the start of the calendar day 28 days on; Tuần and Tháng are the last 7 and 30 days; one right Mã bố mẹ allows one change; no new session while a block is on

## Step 4: Lắng keys
- **When / who:** 12-20 → 12-21 · Me
- **Depends on:** Step 3
- **Uses:** ADR 0002, BACKEND_STRUCTURE (The key list, API: `keys.ts`), APP_FLOW (Any scan)
- **Expected results:**

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | `npm run keys -- coins.csv dev` with a bad and a repeated UID | Both rejected; the rest hashed into JSON | Script test | ✅ `tests/security/keys-script.test.mjs` 4 of 4: "line 3: not a chip UID", "line 4: repeats line 2", exit 1, 2 keys written with the app's own hash; no raw UID in the file; a chip in another batch rejected; a wrong command writes nothing |
| 2 | A sticker's UID / a test coin in a production build / a 3rd key | `not-lang` / `not-lang` / `max-keys` | `tests/security/keys.test.ts` | ✅ 4 of 4, through `app.config.ts`'s real key list: sticker `not-lang` for every scan and refused by `pair`; the coin pairs in development, `not-lang` in production, also when paired before; 3rd key "Tối đa 2 chìa" |
| 3 | Pairing a paired key; removing the last key | "Chìa này đã được ghép rồi"; refused | `keys.test.ts` | ✅ 3 of 3: `already-paired` with that message and nothing changed; `last-key`; with two keys one can go and a new one takes its name. Also: no key change during a block; in Nhà only with a parent's key or code |

- **Status:** ✅ 2026-12-08 (built early, while step 3 waits on `schedulesOverlap`)

## Step 5: Mã bố mẹ
- **When / who:** 12-22 · Me
- **Depends on:** Step 3
- **Uses:** BACKEND_STRUCTURE (Keychain), APP_FLOW (Mã bố mẹ row, grill Q62), threat model risk 1
- **Expected results:**

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | Wrong code 1–4 times | "Sai mã. Còn 4 / 3 / 2 / 1 lần thử"; no proof, nothing changes | `tests/security/parent-code.test.ts` | ✅ `row 1`: left 4, 3, 2, 1 with those four messages; the saved code unchanged; status still `on` |
| 2 | A 5th wrong code, then the right code; then the clock moved or Lắng restarted | "Sai 5 lần nên mã đã khóa. Bố mẹ chạm giọt nước để mở lại."; still switched off; any parent's key the store accepts (for any Nhà action) switches it back on, with the count at 0 | `parent-code.test.ts` | ✅ 2 tests: the 5th is `off` with that message; the right code is `off`, also 30 days later and after a restart over the same Keychain; an unknown tag leaves it off; the key used to change the goal switches it on, and the next wrong code says 4 left |
| 3 | First open with no `lang.db` but old Keychain items | The items are deleted before Setup 1 | `parent-code.test.ts` | ✅ 2 tests: both items gone and status `not-set`; if the Keychain can't be cleared, opening fails before `lang.db` is made, and the next open clears it |
| 4 | The right code | One proof the store accepts once (e.g. ending a Nhà block); the wrong count back to 0 | `parent-code.test.ts` | ✅ after 3 wrong, the right code ends a Nhà session; the same proof is refused (`needs-parent`) on the next one; the next wrong code says 4 left |
| 5 | Making or changing the code; switching Con → Tôi | Exactly 4 digits typed the same twice; changing it in Nhà needs a parent's key or the code; stored as `v1:salt:hash`, never the digits, readable only while unlocked, this device only. Switching to Tôi deletes the code (user, 12-08) | `parent-code.test.ts` | ✅ 10 tests: 3 or 5 digits, a letter, Arabic-Indic digits, a space and a mismatch refused with nothing saved; `v1:<32 hex>:<64 hex>` = SHA-256(salt + code), a new salt each time; no proof or an unknown tag refused, a key or a right code allowed; Tôi deletes both items, `setCode` in Tôi is `nha-only`, back in Con a new code is made; every `expo-secure-store` call passes `WHEN_UNLOCKED_THIS_DEVICE_ONLY` |
| 6 | Lắng closed mid-check, or two checks at once | The wrong try is saved before the digits are compared, and checks run one at a time, so neither gives a free try | `parent-code.test.ts` | ✅ 4 tests: the log reads "save parentCodeTries" then "hash"; if the save fails nothing is compared and no proof is given; 6 checks at once give 4, 3, 2, 1, off, off; an unreadable count is `off`. Each of three deliberate breaks (no queue, compare first, no key reset) failed a test |
| 7 | Standing checks | typecheck, lint, Jest and security tests pass; `expo-secure-store` exactly 58.0.3, as TECH_STACK lists | Command output | ⚠ On the laptop: `npm test` 158 of 158, `node --test` 19 of 19, typecheck and lint clean, `expo install --check` up to date, the lockfile adds only `expo-secure-store` 58.0.3. ✅ CI on `main` after merging PR #25 (9642784): `app` and `security` both passed, 12-08 |

- **Learned:** on Windows `npm test` found 0 tests and still passed, and 6 security tests failed on CRLF and `\` paths; fixed the same day ([expect](expect/2026-12-08-windows-test-setup.md)). Rows 1–6 run against the Keychain stand-in; the real Keychain is checked on the iPhone with the Cài đặt screens (step 12, T8).
- **Status:** ✅ 2026-12-08: 7 of 7 rows (CI green on `main` after PR #25)

## Step 6: Components
- **When / who:** 12-23 → 12-27 · Me
- **Depends on:** Step 1
- **Uses:** FRONTEND_GUIDELINES (all), the boards
- **Expected results:**

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | A component gallery at `/dev/gallery` (a development-only route, left out of iPhone builds; see APP_FLOW) | All 14 components from the table (the drop, chart and circles too; user, 12-09), each in every listed state, with its name and state above it | `gallery.test.tsx` + screenshot at 390 | ✅ `gallery.test.tsx`: the headers are "Thư viện" and the 14 names in order (the table has 14 rows, not 13). Each section shows its states with their names; the 390 screenshots show every one |
| 2 | The gallery at 375, 390 and 430 wide | Same sizes and words as the boards (buttons 54 / 58, rows 52, radius 14 / 18); nothing cut, no sideways scroll | Web-preview screenshots beside the boards: I compare, you glance at the 390 one (user, 12-09) | ✅ / ⚠ In the web preview at 375 × 667, 390 × 844 and 430 × 932: page and scroller no wider than the screen, no text wider than its box, no console messages. Compared with App-Lich, App-TienBo, App-Lang-idle, App-Setup-3 / 5, Nha-CaiDat: buttons 54 / 58, rows 52, radius 14 / 18 match. Fixed on the way: "Đến khi chạm" was cut at 390 (chips now grow from their own width), and the web switch thumb was teal. Where the board and FRONTEND_GUIDELINES differ, the guidelines win: rows 15 / 500 (board 16 / 400), the segment track `banner` (board `border`), past bars `bar` (board `#B9B1A6`). ⚠ Your glance at the 390 one |
| 3 | Every text and background token pair used | Contrast ≥ 4.5:1 (bars ≥ 3:1) | `tokens.test.ts` | ✅ `tokens.test.ts` 12 of 12: 8 text pairs ≥ 4.5:1 (lowest `muted` on `banner` 4.6), bars, today, goal line and circles ≥ 3:1 (`bar` 3.8). A disabled button (`muted` on `border`, 4.1:1) is an inactive control, exempt from 4.5:1; its reason below is `muted` on `bg` (5.1) |
| 4 | Font scale 1.35 | Rows and buttons grow; no text cut | Screen test: every `Text` caps at 1.35×, rows use a minimum height, not a fixed one (automated; the iPhone check comes with the screens, user 12-09) | ✅ `gallery.test.tsx`: all 60+ texts and the name field cap at 1.35× (`AppText`); every button, tab and row uses `minHeight`, none a fixed height. The real iPhone check comes with the screens |
| 5 | Every control | A Vietnamese label and a 44 × 44 target; switches and segments set their state; decorative drawings hidden from VoiceOver; the chart and circles are one image with a sentence ("5 trên 21 ngày") | `components.test.tsx` | ✅ `components.test.tsx` 24 tests + `gallery.test.tsx`: every button, tab and switch is labelled and ≥ 44 to the touch (segment chips 40 + 3 hit slop each side); segments are selected / not, switches checked / not; icons are hidden; step dots, drop, chart ("7 ngày qua: 5 ngày đạt mục tiêu 2 giờ") and circles ("5 trên 21 ngày") are one image each |
| 6 | Reduce Motion on | The ripple stops; the numbers still change | Screen test | ✅ `components.test.tsx`: a read starts the ripple loop; with Reduce Motion on it never starts; still water never moves. (The countdown's numbers come with Emergency, step 10) |
| 7 | A release build | `/dev/gallery` sends you to `/lang` | Routes test | ✅ `routes.test.tsx` › "/dev/gallery sends you to the Lắng tab" in a release build |
| 8 | The placeholder screens and the tab bar | Use the new primary button and tab bar, so there is one of each in the code; they look as before (user, 12-09) | Screen tests + screenshot | ✅ `ScreenPlaceholder` uses `PrimaryButton`, the (tabs) layout uses `TabItem` and `tabBarStyle` from `src/ui/TabBar.tsx`; the 14 route tests pass and /lich at 390 looks as before |
| 9 | Standing checks | typecheck, lint, Jest and security tests pass; CI `app` and `security` pass; no new dependency; no console errors | Command output, CI | ⚠ On the laptop: typecheck and lint clean, Jest 192 of 192, `node --test` 19 of 19, no new dependency (package.json unchanged). CI needs a push |

- **Learned:** the boards and FRONTEND_GUIDELINES disagreed in five places (row size, segment track, past bars, goal line, the drop's gradient); the guidelines won, and they now also list the segment size, the goal line and the drop's tones (12-09). The boards still show the old row size, segment track and past-bar colour.
- **Status:** ✅ 2026-12-09: rows 1 and 3–8; row 2 waits on your glance, row 9 on CI

## Steps 7–12: The screens
Each step lists the APP_FLOW section, the boards and the tests it must pass. Each runs in this order: web preview against the boards at 375, 390 and 430; screen tests; then **you** check the matching T-tests on the iPhone with a new development build.

**Built ahead (2026-12-09, [cinematic look](expect/2026-12-09-cinematic-look.md)):** the Lắng tab and Tiến bộ screens in the Huế dawn look, with sample data and a pretend session (no NFC read, nothing blocked). Steps 8 and 11 keep the look and wire in the real reads, blocks and numbers.

| Step | When | Screens and paths | Uses | Extra expected results |
| --- | --- | --- | --- | --- |
| 7 Setup | 12-28 → 01-03 | Setup 1–5, Cho tôi and Cho con | APP_FLOW First use; boards App-Setup-* | Denied Screen Time stays on Setup 2 with "Thử lại"; iPad stops at Setup 3; T2 |
| 8 Lắng tab and sessions | 01-04 → 01-09 | Idle, blocked, the block screen, the "Mở Lắng" notification | APP_FLOW Start / End a session, rule 3 | `tests/security/deep-link.test.ts`: a `lang://` link only opens the scan; T3, T7 |
| 9 Lịch | 01-10 → 01-13 | List, editor sheet, on/off, read-only during a block | APP_FLOW Schedules, rules 2 and 5 | "Lịch cần dài ít nhất 15 phút"; T4 again with the real screens |
| 10 Emergency and strict mode | 01-14 → 01-16 | Countdown sheet; strict mode on every block; Screen Time switched off | APP_FLOW Emergency, decision rows | T5, T6 |
| 11 Tiến bộ and sharing | 01-17 → 01-20 | Tuần / Tháng, chart (`bar` token), Lòng bền, share image | APP_FLOW See progress; FRONTEND 7-day chart | 21 simulated days reach 21/21; the image is 1080 × 1920; T9, T10 |
| 12 Cài đặt, Nhà, help | 01-21 → 01-24 | Keys, goal, Tôi / Con, Mã bố mẹ, 3 guides, "Mất chìa", Zalo, device line | APP_FLOW Settings, Nhà, Lost keys | Every Nhà change asks for a key or the code; T8 |

## Step 13: Privacy and polish, then the feature freeze
- **When / who:** 01-24 → 01-25 · Me
- **Expected results:**

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | The app's source | No `fetch`, `XMLHttpRequest` or WebSocket; only the Zalo link and the share sheet leave the app | `tests/security/no-network.test.ts` | ☐ |
| 2 | VoiceOver through every screen | Every control has a Vietnamese label | Your recording + label test | ☐ |
| 3 | All 15 boards vs the built screens | Same layout and words, or the board is updated | Side-by-side screenshots | ☐ |
| 4 | The security audit | Clean, or findings fixed or accepted | `security-baseline` audit table | ☐ |

- **Status:** ☐

## Step 14: TestFlight
- **When / who:** 01-25 → 01-31 · You, with 10–20 testers on different iPhones. Me: fixes only
- **Depends on:** Apple's Family Controls **Distribution** approval for all 4 bundle IDs (asked for on 12-07). **This is the critical path:** without it there is no TestFlight and no App Store.
- **Expected results:** T1–T11 from launch-steps pass on at least 4 iPhone models and iOS 17, 18 and 26. ☐

## Step 15: App Store and the pilot key list
- **When / who:** submit ~02-01, release ~02-10 · You submit; I prepare the text, screenshots and the review video script (B8)
- **Expected results:**
  1. Live in the VN App Store before the first box ships. ☐
  2. The pilot batch's chip IDs, read at packing, are in an update that is live before shipping. Every packed drop shows "paired" on a release build. ☐
- **Status:** ☐
