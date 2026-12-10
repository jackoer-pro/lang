# App flow

Lắng v1, iPhone only. Built from the [PRD](PRD.md) §4–5, the [grill](grill/2026-12-03-v1-plan.md) and the app boards on the [Lắng canvas](https://claude.ai/artifact/2K2SYqaMXi7MYBwuojtEci) (rows "Ứng dụng v1"). Screen names match the boards. Phase 3 (2026-12-05); the six open rules were decided at the gate.

## Screens
11 of our own, plus the share image and 3 that iOS draws. Routes are working names; `TECH_STACK.md` fixes the router.

| Screen | Route | Who can see it | What it's for |
| --- | --- | --- | --- |
| Setup 1 · Welcome (`App-Setup-1`) | `/setup/welcome` | First open | Lời Bác, "Lắng dành cho ai?": **Cho tôi** or **Cho con** |
| Setup 2 · Screen Time (`App-Setup-2`) | `/setup/screen-time` | Setup | Why Lắng needs Screen Time; "Cho phép" opens Apple's prompt, then the notification prompt (rule 6) |
| Setup 3 · Pair (`App-Setup-3`) | `/setup/pair` | Setup | "Ghép giọt nước": scan the drop (the parent's drop, in Cho con) |
| Setup 4 · Block list (`App-Setup-4`) | `/setup/list` | Setup | Pick apps, categories and websites in Apple's picker; daily goal shown (2 giờ) |
| Setup 5 · Mã bố mẹ (`App-Setup-5-Con`) | `/setup/passcode` | Setup, Cho con only | The parent makes a 4-digit **Mã bố mẹ** for Lắng, then sets the same digits as the Apple Screen Time passcode (guide) |
| **Lắng** tab (`App-Lang-idle`, `App-Lang-blocked`, `Nha-Lang-blocked`) | `/lang` | After setup | The dawn pond picture on top. Idle: block list row, length, "Lắng lại", one status line. Blocked: "Đang lắng", elapsed or remaining time, what is blocked, how to open |
| **Tiến bộ** tab (`App-TienBo`) | `/tien-bo` | After setup | Tuần / Tháng, today vs goal, 7-day chart, totals, best streak, Lòng bền x/21 as 21 stepping stones (after 21 the number keeps counting and every stone stays crossed), "Chia sẻ" |
| **Lịch** tab (`App-Lich`) | `/lich` | After setup | Up to 3 schedules with on/off switches, the next start, "Thêm lịch" |
| **Cài đặt** tab (`App-CaiDat`, `Nha-CaiDat`) | `/cai-dat` | After setup | Lắng keys (up to 2 drops), Mã bố mẹ (Nhà), daily goal, Tôi / Con, emergency count, help guides, Zalo support |
| Schedule editor, sheet (`App-Lich-edit`) | `/lich/[id]` | From Lịch | Name, days, start, end; Lưu, Hủy, Xóa lịch |
| Emergency countdown, sheet (`App-Emergency`) | `/khan-cap` | During a block, Tôi only, ≥ 1 left | 5-minute calm countdown, then everything opens |
| Share image (`App-Share-image`) | none | From "Chia sẻ" | A 9:16 image made on the phone, handed to the iOS share sheet |
| *iOS:* NFC scan sheet | none | Any scan | "Đặt giọt nước sát mép trên iPhone"; vibrates on a read |
| *iOS:* App picker (FamilyActivityPicker) | none | Setup 4, "Sửa danh sách" | Apple's picker; Lắng never sees app names |
| *iOS:* Block screen (shield) | none | Opening a blocked app | Our quote and colours, "Để sau" (close), "Mở Lắng" (sends a notification that opens the scan) |

The two help guides ("Khóa chặt hơn", "Gỡ chặn hoàn toàn") are steps inside Cài đặt, not separate screens.

**Development only:** `/dev/gallery` shows every component and state from FRONTEND_GUIDELINES, for screenshots in the web preview, and `/dev/spike` is the iPhone test screen from plan step 2 (read a key's chip ID, start a 30-minute block, end it, set a schedule). Both are unreachable in release builds (approved with the plan, 2026-12-05).

## Main paths

### First use, for me (Cho tôi)
1. Setup 1 → **Cho tôi**.
2. Setup 2 → "Cho phép" → Apple's Screen Time prompt → allowed → the notification prompt (allowed or not, setup goes on).
3. Setup 3 → "Ghép giọt nước" → NFC sheet → hold the drop → vibrates → paired as **Giọt nước**.
4. Setup 4 → "Sửa danh sách" → Apple's picker → done → "Xong, bắt đầu".
5. Lắng tab, idle.

### First use, for my child (Cho con), on the child's iPhone
1–4. As above; the drop in step 3 is the **parent's** key.
5. Setup 5 → the parent types a 4-digit **Mã bố mẹ** twice → "Mở Cài đặt" (iOS Settings) → sets the same digits as the Screen Time passcode → back → "Tôi đã đặt mã".
6. Lắng tab in **Nhà** mode.

### Start a session (Tôi)
1. Lắng tab, idle → pick a length: **Đến khi chạm** (default), 30 phút, 1 giờ, 2 giờ.
2. "Lắng lại" → NFC sheet → hold a paired drop → the block starts (strict mode on).
3. Lắng tab shows "Đang lắng", the elapsed time (or the time left) and "Chạm giọt nước để mở".

### End a session
- **By tap:** Lắng tab → "Chạm giọt nước để mở" → NFC sheet → a paired key → everything opens.
- **From a blocked app:** block screen → "Mở Lắng" → notification → tap it → Lắng opens on the NFC sheet → a key → opens.
- **By time:** a timed session ends by itself, even if Lắng isn't running.

### Emergency unlock (Tôi only)
1. Lắng tab, blocked → "Mở khẩn cấp · còn N lần" → countdown sheet (5:00).
2. "Thôi, lắng tiếp" closes it; nothing is used.
3. At 0:00 everything opens; one unlock is used. The count refills 4 weeks after each use.

### Schedules
1. Lịch → "Thêm lịch" → editor: name, days (T2–CN), start, end (overnight allowed) → "Lưu".
2. At the start time the block begins by itself; the Lắng tab shows the schedule's name and "đến 21:30".
3. It ends at the end time. A tap ends **today's run** only; the schedule runs again next time.
4. Each schedule has an on/off switch; the editor has "Xóa lịch".

### See progress and share
1. Tiến bộ → Tuần / Tháng.
2. "Chia sẻ" → the 9:16 image → iOS share sheet (Zalo, Facebook, TikTok). Nothing is uploaded by Lắng.

### Settings and help
- **Chìa Lắng:** lists "Giọt nước" (and "Giọt nước 2"). "Ghép thêm giọt nước" (a replacement drop) → NFC sheet → paired. Most 2 keys; removing one follows rule 4.
- **Mục tiêu mỗi ngày:** 1 to 8 giờ, whole hours (default 2). Tiến bộ and the status line use it; changing it never rewrites past days.
- **Khóa chặt hơn:** steps to set a Screen Time passcode (locks Lắng's access on iOS 26.4+).
- **Gỡ chặn hoàn toàn:** steps for a block that stays after deleting the app.
- **Mất chìa:** the steps in "Lost keys" below.
- **Hỗ trợ qua Zalo:** opens the Zalo OA; "Sao chép" copies "iPhone 13 · iOS 18.2 · Lắng 1.0".

### Nhà (Cho con)
- The child can start **timed** sessions only (rule 3).
- Schedules run as above, but **only the parent's keys or the Mã bố mẹ** end one early ("Bố mẹ chạm giọt nước để mở", or "Nhập mã bố mẹ"). No emergency unlocks.
- Changing the block list, schedules, goal, keys or Tôi / Con first asks for a parent's key or the Mã bố mẹ ("Cần chìa hoặc mã bố mẹ"). The code is changed in Cài đặt the same way.
- Switching Con → Tôi deletes the Mã bố mẹ. Switching back to Con asks for a new one, as on Setup 5 (user, 2026-12-08).

### Lost keys (no remote unlock: there is no server)
- **One of two drops lost:** the other still works. Remove the lost one in Cài đặt when nothing is blocked.
- **Tôi, both lost:** "Mở khẩn cấp" (5 minutes) frees the phone. With none left, switching Lắng off in iOS Settings frees it and ends the Lòng bền streak. Then buy a new box and pair its keys.
- **Cho con, both lost:** the parent types the Mã bố mẹ. Code forgotten, or switched off after 5 wrong tries: the Apple Screen Time passcode lets the parent switch Lắng off, then set Lắng up again.
- **Support (Zalo):** sends these steps as a ready message and helps pair the new keys. It can't unlock a phone from far away.

## Words on the Lắng and Tiến bộ tabs (agreed 2026-12-09)
As few words as the screen needs; the picture and the buttons say the rest. One word for blocking: **chặn**.

| Where | Words |
| --- | --- |
| Lắng, idle | Lắng · Danh sách chặn, "6 ứng dụng · 2 web" · Đến khi chạm / 30 phút / 1 giờ / 2 giờ · **Lắng lại** · "Hôm nay 1 giờ 12 phút / 2 giờ · Lòng bền 5/21" |
| Lắng, blocked | Đang lắng · the time ("0:42", or what's left in a timed session) · "Đang chặn 6 ứng dụng, 2 web" · **Chạm giọt nước để mở** · "Mở khẩn cấp · còn 3 lần" (Tôi only) |
| Tiến bộ | Tiến bộ · Tuần / Tháng · Hôm nay, "1 giờ 12 phút", "Còn 48 phút là đủ 2 giờ" (or "Đã đủ 2 giờ") · "7 ngày qua" (Tháng: "30 ngày qua"), the goal line labelled "2 giờ" · Đã lắng · Chuỗi dài nhất · Lòng bền 5/21 · "Chỉ sợ lòng không bền." credited "Bác Hồ" · **Chia sẻ** |

Dropped on 12-09: "Nước lắng thì trong." under the drop (the picture says it), "Đến khi chạm lại giọt nước" (the button says it), "Mục tiêu 2 giờ · còn 48 phút", "vạch đứt là mục tiêu", "Tổng đã lắng", "Mốc tiếp: 7 ngày" (the bigger stone shows it).

## Decision points
| Where | Branches on | Then |
| --- | --- | --- |
| Setup 1 | Cho tôi / Cho con | Sets Tôi or Nhà mode; Cho con adds Setup 5 |
| Setup 2 | Screen Time allowed / denied | Denied: stay, explain, "Thử lại". Lắng can't work without it |
| Any scan | A paired key / a Lắng key not paired here / not a Lắng key / cancelled | Not paired: "Chìa này chưa được ghép với máy". Not on Lắng's list: "Đây không phải chìa Lắng. Nếu bạn vừa mua giọt Lắng mới, hãy cập nhật ứng dụng." Nothing changes in either case. Pairing a key that is already paired: "Chìa này đã được ghép rồi". Cancelled: back, nothing changes |
| Lắng tab | Idle / blocked by a session / blocked by a schedule | Different status text and buttons (boards `idle`, `blocked`, `Nha-blocked`) |
| Block list, schedules, keys | A block is on | Read-only, with "Chỉ sửa được khi không đang lắng" (rules 2, 4) |
| "Thêm lịch" | 3 schedules exist | Hidden; "Tối đa 3 lịch" stays |
| "Mở khẩn cấp" | Tôi with ≥ 1 left / 0 left / Nhà | Shown / disabled with the refill date / not shown |
| Any change in Nhà | A parent's key, the Mã bố mẹ, or neither | Key or code first; an unknown tag or a wrong code changes nothing |
| Mã bố mẹ | Right / wrong / switched off | Wrong: "Sai mã. Còn 4 lần thử" (3, 2, 1) and the boxes clear. **5 wrong in a row switch the code off:** "Sai 5 lần nên mã đã khóa. Bố mẹ chạm giọt nước để mở lại." A parent's key still works and switches the code back on, whatever it was scanned for; a right code resets the count. No waits, so changing the clock changes nothing |
| Screen Time access | Switched off in iOS Settings | Next open: a banner to allow it again. If a block was on, it counts as one emergency unlock and the Lòng bền streak ends |
| Khóa chặt hơn | iOS ≥ 26.4 or older | Older: the guide's first step is "update iOS" |
| Device | Has NFC (iPhone) / none (iPad) | No NFC: Setup 3 says Lắng needs an iPhone, and stops |

## Empty, loading and error states
Everything runs on the phone, so there is no loading or offline state except where noted.

| Screen | Empty | Loading | Error | Offline |
| --- | --- | --- | --- | --- |
| Lắng tab | Block list empty: "Lắng lại" disabled, "Chọn ứng dụng trước" | – | No Screen Time access: banner + "Cho phép lại" | Works |
| Tiến bộ | First day: zeros and "Lắng lần đầu để thấy tiến bộ" | – | – | Works |
| Lịch | "Chưa có lịch" + "Thêm lịch" | – | Start = end: "Giờ kết thúc phải khác giờ bắt đầu". Shorter than 15 minutes (Apple's minimum): "Lịch cần dài ít nhất 15 phút". No day picked, or overlaps another schedule (rule 5): Lưu disabled | Works |
| Cài đặt | One key: "Ghép thêm giọt nước" shown | – | A third key: "Tối đa 2 chìa" | "Hỗ trợ qua Zalo" needs Zalo and internet; the device line can still be copied |
| NFC sheet | – | iOS's sheet, about 60 s | Unknown tag, read failed: retry in the sheet | Works |
| Block screen | – | – | Notifications off: "Mở Lắng" can't open the app; the Lắng tab shows "Bật thông báo để mở từ màn hình chặn" | Works |

## Rules decided at the Phase 3 gate (2026-12-05)
The user said yes to all six, and to keep the logic close to Brick and Bloom, learning from their complaints. Later at the gate: only Lắng keys pair (grill Q54; drops only since Q64, [ADR 0002](adr/0002-only-lang-keys-pair.md)); the rules below say "key" for either.
1. **An emergency unlock doesn't end the Lòng bền streak.** The time before it counts for today. Only switching off Screen Time access ends the streak.
2. **Schedules are read-only while a block is on**, like the block list (Brick: "must be unblocked to edit").
3. **In Nhà the child can start timed sessions only** (30 phút, 1 giờ, 2 giờ), never "Đến khi chạm", so lost parent keys can't leave the phone locked.
4. **A drop can be removed when nothing is blocked, but never the last one.**
5. **Schedules can't overlap.** The editor says "Trùng giờ với lịch Giờ học" and Lưu stays disabled (Brick: one active schedule at a time).
6. **Notification permission is asked on Setup 2**, right after Screen Time, in one line: "Cho phép thông báo để mở Lắng từ màn hình chặn". No extra screen.

## Map
```mermaid
flowchart LR
  S1[Setup 1] --> S2[Setup 2 · Screen Time] --> S3[Setup 3 · Pair] --> S4[Setup 4 · List]
  S4 -->|Cho tôi| L[Lắng tab]
  S4 -->|Cho con| S5[Setup 5 · Mã bố mẹ] --> L
  L <--> T[Tiến bộ] & C[Lịch] & D[Cài đặt]
  L -->|Lắng lại + key| B[Blocked]
  B -->|key| L
  B -->|Mở khẩn cấp, Tôi| E[Countdown] -->|5:00| L
  C --> CE[Schedule editor]
  T -->|Chia sẻ| SH[Share sheet]
  X[Blocked app · shield] -->|Mở Lắng → notification| B
```
