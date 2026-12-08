# Backend structure

**There is no backend.** Lắng keeps everything on the iPhone and sends nothing ([PRD](PRD.md) §5, §7; [TECH_STACK](TECH_STACK.md#not-allowed)). This file describes the data on the phone and the rules around it. There are four places to store data:

| Store | Holds | Who reads it |
| --- | --- | --- |
| SQLite `lang.db` (`expo-sqlite`) | Keys, blocks, schedules, emergency uses, settings | The app |
| Keychain (`expo-secure-store`, this device only) | The Mã bố mẹ hash and its wrong tries | The app |
| App Group `group.<bundle id>` (UserDefaults, through the Screen Time library) | The block list, shield text, active monitors, the extension's event log | The app and the 3 extensions |
| The app bundle | The list of Lắng keys (hashed chip IDs) | The app |

The bundle ID is **`vn.lang.app`** (grill Q65), the extensions `vn.lang.app.<target>`, the App Group `group.vn.lang.app`. It can't change after the Family Controls requests.

## Data model
SQLite, migrated with `PRAGMA user_version`. Times are Unix milliseconds. A "day" is the phone's local calendar day.

| Table | Field | Type | Rules (required, unique, default) | Relation |
| --- | --- | --- | --- | --- |
| `keys` | `id` | integer | primary key | |
| | `hash` | text | required, unique; 64 hex chars from the key list | |
| | `kind` | text | `drop`, taken from the key list (the only kind since grill Q64) | |
| | `name` | text | "Giọt nước", or "Giọt nước 2" for the second | |
| | `paired_at` | integer | required | |
| `schedules` | `id` | integer | primary key | |
| | `name` | text | required, 1–30 characters after trimming | |
| | `days` | integer | 1–127, bit 0 = T2 … bit 6 = CN | |
| | `start_min`, `end_min` | integer | 0–1439 each, not equal; `end < start` means overnight | |
| | `enabled` | integer | 0 or 1, default 1 | |
| | `skip_until` | integer | null, or the end of today's run that a key ended early | |
| `blocks` | `id` | integer | primary key | |
| | `kind` | text | `session` or `schedule` | |
| | `schedule_id` | integer | null for sessions | → `schedules.id`, set null on delete |
| | `started_at` | integer | required | |
| | `planned_end_at` | integer | null = "Đến khi chạm" | |
| | `ended_at` | integer | null while running | |
| | `ended_by` | text | `key`, `code`, `time`, `emergency` or `screen_time_off` | |
| `emergency_uses` | `used_at` | integer | required | → `blocks.id` |
| `goal_changes` | `changed_at`, `goal_min` | integer | `goal_min` 60–480 in whole hours; the first row is 120 at setup | |
| `settings` | one row | | `mode` (`toi`/`nha`), `setup_done_at`, `streak_broken_at`, counts for "6 ứng dụng · 2 trang web" | |

**Derived, never stored:**
- **Focus time for a day** is the union of `blocks` intervals clipped to that day. A session during a schedule isn't counted twice, and a block past midnight is split between the two days. A block ended by `screen_time_off` counts nothing and uses one emergency unlock ([APP_FLOW](APP_FLOW.md#decision-points)).
- **A day meets the goal** when its focus time is at least the goal in force at the end of that day (`goal_changes`), so changing the goal never rewrites past days.
- **Lòng bền** is the number of days in a row that met the goal, up to today (today joins once it meets the goal). It ends on a missed day, and at `streak_broken_at`. An emergency unlock doesn't end it (rule 1). After 21 days the number keeps counting and the 21 circles stay full. **Best streak** is the longest such run. A day that met the goal still counts towards it if the streak broke later that day, so the best never goes down.
- **Emergency unlocks left** = 3 minus the uses in the last 28 days. The refill date shown is the oldest of those uses plus 28 days.

**Schedule runs are written by the app**, not the extension. On each open, Lắng fills in `blocks` rows for runs since the last open, from the schedules and the extension's event log. Schedules can't change during a block (rule 2), so this is exact.

**The Keychain** holds two items, readable only while the phone is unlocked and never copied to another device:
- `parentCode`: `v1:<16-byte salt hex>:<SHA-256(salt + code) hex>`.
- `parentCodeTries`: `{ wrong }`, 0–5. At 5 the code is switched off: only a parent's key works, and any key the store accepts resets the count; a right code before then resets it too. Nothing depends on the clock (grill Q62). Each try is counted before the digits are compared, and tries run one at a time, so closing Lắng mid-check gains nothing.

Switching to Tôi deletes both items; switching back to Con makes a new code. Before setup is finished the code can be made again freely; after that, changing it needs Nhà and a parent's key or the code.

**Keychain items survive deleting the app on iOS**, so a first open with no `lang.db` deletes them before Setup 1.

**The key list** is one JSON file per batch in `src/keys/batches/`, merged at build time:

```json
{ "batch": "2027-01-pilot", "keys": [{ "h": "<64 hex>", "k": "drop" }, { "h": "<64 hex>", "k": "drop" }] }
```

- `h` = SHA-256 of `"lang-keys-v1:" + UID`, with the UID as uppercase hex and no separators (14 characters for NTAG213).
- `npm run keys` builds a batch file from the packing read test's CSV. It rejects bad or repeated UIDs, and any already in another batch.
- `app.config.ts` merges the batches into the app's config (`extra.keyList`) at build time; a bad entry or a chip in two batches stops the build.
- A chip not on the list is `not-lang` even if it was paired before (a test coin from a development build, once a production build is installed).
- The 12 test coins are in `src/keys/dev.json`, added only to `development` builds ([ADR 0002](adr/0002-only-lang-keys-pair.md)).

## API
**No HTTP API.** Screens never call Screen Time, NFC, notifications or SQLite directly. They go through four modules in `src/native/` (and `store.ts`). Each native module has an iPhone file (`.ios.ts`) and a web stub with the same names, so the web preview and tests run without the phone:

| Module | Call | Returns |
| --- | --- | --- |
| `keys.ts` | `scan(purpose)`, where purpose is `pair`, `unlock` or `parent` | `paired`, `already-paired`, `not-paired`, `not-lang`, `cancelled` or `read-failed`, plus the key |
| | `list()` | The keys on this phone (Cài đặt › Chìa Lắng) |
| | `pair(key, auth?)`, `remove(id, auth?)` | Fails with `max-keys`, `last-key`, `blocked`, `needs-parent`, `already-paired` or `not-lang`. The first key (Setup 3) needs no key or code; after that the rules for editing keys apply |
| | `readChipDev()`, development builds only | The raw UID and its hash, for the iPhone test screen. `null` in release builds |
| `blocking.ts` | `authStatus()`, `requestAuth()` | `approved`, `denied` or `not-determined` |
| | `<ListPicker visible onClose>`, `listSummary()` | Apple's app picker as a sheet; the list's counts of apps, categories and websites (Apple never tells the app which ones) |
| | `isBlocking()`, `startSession(minutes or null)`, `endBlock(by)` | The library's result, mapped to our own types. Any block also turns on strict mode (the patch) |
| | `syncSchedules(schedules)`, `activeMonitors()` | Replaces every schedule monitor and returns how many it started: 1 for "every day", 1 per chosen day otherwise, at most 19 so the session's monitor fits Apple's 20 |
| `notifications.ts` | `useTappedNotification()`, `requestPermission()` | The id of the notification that opened the app (the block screen's "Mở Lắng"), or `null`; `granted`, `denied` or `undetermined`. Local only, no push |
| `store.ts` | Reads and writes for the tables above, plus `today()`, `week()`, `month()` and `streak()` | Plain objects |

## Auth and permissions
There are no accounts. Permission depends on the mode, a key and the Mã bố mẹ:

| Action | Tôi | Nhà, the child | Nhà, with a parent's key or the code |
| --- | --- | --- | --- |
| Start a session | Any length | Timed only (rule 3) | Timed only |
| End a block early | A paired key | – | Yes |
| Emergency unlock | ≥ 1 left | – | – |
| Edit the block list, schedules or keys | Only when nothing is blocked | – | Only when nothing is blocked |
| Change the goal or Tôi / Con | Yes | – | Yes |
| Change the Mã bố mẹ | – | – | Yes |
| See Tiến bộ, share, read the help | Yes | Yes | Yes |

A key is a parent's key only when its hash is in `keys`. An unknown tag or a wrong code changes nothing.

## Validation
Enforced in `store.ts` before anything is saved. The screens show the message.

| Input | Rule | When it fails |
| --- | --- | --- |
| Schedule name | 1–30 characters after trimming | Lưu disabled |
| Schedule days | At least one | Lưu disabled |
| Start and end | Not equal | "Giờ kết thúc phải khác giờ bắt đầu" |
| Schedule length | At least 15 minutes, Apple's minimum (checked in the spike) | "Lịch cần dài ít nhất 15 phút" |
| Overlap | Not overlapping another enabled schedule on any day, overnight included (rule 5) | "Trùng giờ với lịch …", Lưu disabled |
| Number of schedules | At most 3 | "Thêm lịch" hidden |
| Session length | `null`, 30, 60 or 120 minutes; not `null` in Nhà | – |
| Mã bố mẹ | Exactly 4 digits, typed the same twice; at most 5 wrong tries in a row | The boxes clear; after 5, the code is off until a parent's key |
| Key | Its hash is on the list; at most 2 keys | "Đây không phải chìa Lắng…" / "Tối đa 2 chìa" |
| Goal | 1–8 hours, whole hours | – |

## Background jobs, files and third-party services
- **The 3 iOS extensions** (from the Screen Time library):
  - **DeviceActivityMonitor** starts and ends schedule runs and timed sessions while Lắng is closed, and turns strict mode on and off (our patch).
  - **ShieldConfiguration** draws the block screen from the App Group text.
  - **ShieldAction** handles the two buttons: "Mở Lắng" posts a local notification, "Để sau" closes the block screen.
- **Notifications:** local only, never push.
- **Files:** the share image is written to the cache folder and deleted after sharing. There are no other files.
- **Third parties:**
  - Apple's Screen Time and Core NFC, on the phone.
  - The Zalo OA link, which opens Zalo. Nothing is sent automatically.
- **Backups:** `lang.db` is part of the user's own iPhone backup. The Keychain items are not, so after a restore to a new iPhone Lắng asks for Screen Time again, and in Nhà the parent makes the Mã bố mẹ again.

## Security
`docs/security/threat-model.md` comes from the security-baseline step, offered at this gate. Known now:
- **A clone chip** with a writable ID can copy one key ([ADR 0002](adr/0002-only-lang-keys-pair.md)).
- **The 4-digit code has 10,000 values.** The hash only keeps the digits out of plain sight; the cap of 5 wrong tries is what stops guessing (at most a 5 in 10,000 chance). It doesn't use the clock, so changing the time doesn't help.
- **Escape by design:** deleting Lắng, or switching off its Screen Time access, ends a block. Strict mode blocks deleting during a block, and on iOS 26.4+ a Screen Time passcode locks the switch.
- **Nothing leaves the phone**, so there is no server to breach. The abuse tests in `tests/security/` cover the key list, the code cap and the Nhà permissions.
