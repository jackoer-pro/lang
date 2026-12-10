# Frontend guidelines

Taken from the 15 app boards on the [Lắng canvas](https://claude.ai/artifact/2K2SYqaMXi7MYBwuojtEci) (rows "Ứng dụng v1"), measured 2026-12-05. When a board and this file disagree, this file wins and the board is updated. Code reads every value from `src/ui/tokens.ts`; no hex codes or font sizes inside screens.

**The Huế dawn look (2026-12-09, canvas rows "Hướng A"):** the Lắng tab opens on a painted lotus pond at dawn, seen from under a Huế roof edge, made plain in Apple's way: one picture at the top, grouped rows below, lots of space. Everyday screens stay calm paper with dark wood for what you press. Light, not effects: no flares, glows or light streaks.

## Tokens
**v1 is light only.** `app.json` sets `userInterfaceStyle: "light"`, so the Dark column is empty on purpose. Stone, warm grey and Huế dark wood; no red anywhere in the app (PRD §5).

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `bg` | `#F1ECE4` | – | Screen background; text on dark buttons |
| `surface` | `#FAF7F2` | – | Cards, list groups, inputs, tab bar |
| `banner` | `#E6E0D6` | – | Status banners, the segmented track, icon tiles |
| `border` | `#DDD5C9` | – | Card borders, row dividers, the tab bar's top line |
| `text` | `#2B2926` | – | Body text and headings (12.3:1 on `bg`) |
| `muted` | `#68625B` | – | Secondary text, labels, inactive tabs (5.1:1 on `bg`, 4.6:1 on `banner`) |
| `ink` | `#3A2F28` | – | Huế dark wood (12-09; was charcoal `#34312D`): primary buttons, the active tab, today's bar, crossed stepping stones (11.0:1 with `bg` text) |
| `bar` | `#857D73` | – | Past days in the chart (3.8:1 on `surface`, 3.1:1 on their `banner` track) and the outline of stones still to cross |
| `line` | `#B9B1A6` | – | Decoration only: the scan arcs on Setup 3 and the chart's two window rails. The goal line carries meaning, so it is `ink`, dashed (12-09) |
| `drop-*` | `#7D756B`, `#5F584F`, `#857D73`, `#FFFFFF`, and the board's gradient and edge tones `#FDFCFA`, `#E9E4DC`, `#BDB5AA`, `#6A635A`, `#4E4842` | – | Inside the drop and ripple drawing only, never for text |

**Type.** Two families, loaded at build time:
- **Lora** for headings, numbers and quotes: weights 600, plus 400 italic for quotes.
- **Be Vietnam Pro** for everything else: weights 400, 500 and 600. It is drawn for Vietnamese diacritics.

| Style | Font | Size / line height | Use |
| --- | --- | --- | --- |
| `timer` | Lora 600 | 60 / 1.0 | Elapsed or remaining time |
| `title` | Lora 600 | 30 / 1.2 | Screen titles (h1) |
| `stat` | Lora 600 | 24 / 1.2 | Numbers on Tiến bộ ("42 giờ") |
| `section` | Lora 600 | 22 / 1.25 | Card headings ("Lòng bền 5/21") |
| `quote` | Lora 400 italic | 17 / 1.5 (15–20 by place) | "Nước lắng thì trong." and the Lời Bác lines |
| `button-lg` | Be Vietnam Pro 600 | 17 | "Lắng lại", "Chạm giọt nước để mở" |
| `button` / `sheet-title` | Be Vietnam Pro 600 | 16 / 17 | Other primary buttons; sheet titles |
| `body` | Be Vietnam Pro 400 | 16 / 1.5 | Paragraphs |
| `row` | Be Vietnam Pro 500 | 15 | List rows, text buttons |
| `segment` | Be Vietnam Pro 500, 600 when selected | 14 | Segmented control chips (from the boards, 12-09) |
| `small` | Be Vietnam Pro 400 | 14 / 1.55 | Hints under buttons, status lines |
| `label` | Be Vietnam Pro 600 | 13 | Field labels and row sublabels (400) |
| `tab` | Be Vietnam Pro 500, 600 when active | 12 | Tab labels, chart day names |

The share image is the one exception: a 104 Lora number on a fixed 1080 × 1920 canvas.

**Spacing:** 4, 6, 8, 10, 12, 14, 16, 20, 24, 32. Screens use 20 at the sides and 14–16 between blocks.
**Radius:** 6 for chart bars, 10 for segment chips, 12 for inputs, 14 for buttons, rows and banners, 18 for cards, 999 for pills and switches.
**Shadow:** one, on the selected segment chip only: `0 1px 2px rgba(31,42,46,0.18)`. Everything else is flat, with borders.

## Layout
- **One column, portrait only**, iPhone only (no iPad: it has no NFC).
- Boards are 390 × 844 (iPhone 13). Every screen must also work at **375 × 667** (iPhone SE: content scrolls, nothing is hidden under the tab bar) and **430 × 932**.
- Top and bottom spacing come from the safe-area insets, never a fixed 56 or 26. The tab bar is 58 tall plus the bottom inset.
- Setup screens: step dots, a title, content, then the primary button pinned at the bottom.
- Sheets (schedule editor, emergency) are native form sheets with a 17/600 title and Hủy / Lưu.

## Components
Touch screens have no hover: "pressed" replaces it, and "focus" means VoiceOver focus.

| Component | States | Used on |
| --- | --- | --- |
| **Primary button**: `ink` fill, `bg` text, radius 14, 54 tall (58 for the big Lắng action) | default · pressed (opacity 0.85) · disabled (`border` fill, `muted` text, with a reason below it) · waiting (the iOS NFC sheet is the loading state, so no spinner) | Setup, Lắng, Emergency |
| **Text button**: no fill, `muted` 15/500, 44 tall | default · pressed · disabled | "Để sau", "Mở khẩn cấp · còn 3 lần", "Thôi, lắng tiếp" |
| **List group + row**: `surface`, 1px `border`, radius 14; rows 52 tall with a divider inset 16; a chevron when it opens something | default · pressed · read-only ("Chỉ sửa được khi không đang lắng", or "Cần chìa hoặc mã bố mẹ" in Nhà) | Cài đặt, Lịch |
| **Card**: `surface`, 1px `border`, radius 18, padding 16 | – | Tiến bộ, Setup 4 |
| **Banner**: `banner` fill, radius 14, padding 12 × 14, icon + one line | info · warning (same look, different words; never red) | Nhà Cài đặt, no Screen Time access, notifications off |
| **Segmented control**: `banner` track, the selected chip on `bg` with the shadow | selected · unselected · disabled during a block | Session length, Tuần / Tháng |
| **Switch**: iOS style, `ink` when on | on · off · disabled during a block | Each schedule in Lịch |
| **Text input**: `surface`, 1px `border`, radius 12, 50 tall, 13/600 label above | default · focused (`ink` border) · error (message below in `text`, Lưu disabled) | Schedule name |
| **Code boxes**: 4 boxes, a number keypad, digits hidden after typing | empty · typing · done ("Đã tạo" with a tick) · wrong ("Sai mã. Còn 4 lần thử", the boxes clear) · switched off after 5 wrong ("Sai 5 lần nên mã đã khóa…", keypad disabled) | Setup 5, Nhà unlock, Cài đặt |
| **Tab bar**: `surface`, top `border`, 24px line icons (stroke 1.8), 12px labels | active (`ink`, 600) · inactive (`muted`, 500) | The 4 tabs |
| **Step dots** | current · done · to do | Setup 1–5 |
| **Drop and ripple** (SVG), the big drop | still · ripple (on a read; off with Reduce Motion) | Setup 3 |
| **Dawn pond scene**: a painted picture (`assets/pond.jpg`) across the top of the Lắng tab, under the status bar. Its height is the smaller of its own and half the screen, cropped from the sky down. A thin Huế roof edge at the top, with a small drop (24 wide) hanging from it. The picture is decorative; the state is in the text below | idle (the drop hangs) · a session starts (the drop falls in about 0.5 s and three rings spread over 1.6 s) · blocked (a small new bead at the eave) · it ends (the bead fills out again) · Reduce Motion (the drop fades; nothing moves) | Lắng tab |
| **7-day chart**, drawn as a window: thin bars (8 wide) standing on a bottom rail, under a top rail | today (`ink`, bold day name and its value) · past days (`bar`) · goal line (`ink`, dashed, labelled "2 giờ") | Tiến bộ |
| **Lòng bền stepping stones**: 21 on a gentle path; 7, 14 and 21 are bigger, so the next milestone shows | crossed (`ink`) · to cross (`bar` outline) | Tiến bộ, share image |

## Accessibility
- Text contrast is at least 4.5:1 (the lowest pair is `muted` on `banner`, 4.6:1). Bars and icons that carry meaning are at least 3:1.
- Every control is at least 44 × 44 and has a Vietnamese `accessibilityLabel`; switches and segments set `accessibilityState`.
- Decorative drawings are hidden from VoiceOver. Meaningful ones are one image with a sentence, as on the boards: "Đạt 60% mục tiêu hôm nay", "7 ngày qua: 5 ngày đạt mục tiêu 2 giờ", "5 trên 21 ngày", "Còn 4 phút 38 giây".
- Text follows Dynamic Type up to 1.35× (`maxFontSizeMultiplier`), and rows grow rather than cut words.
- With Reduce Motion on, the falling drop, the ripple and countdown animations stop (the drop fades instead); the numbers still change.
- A key read gives a vibration **and** text: haptics are never the only sign. Colour is never the only sign either: today is also bold.

## Words
- **Vietnamese only**, calm and short. Say "bạn" in Cho tôi. In Nhà, the screens the child sees say "con", and the parent's steps say "bố mẹ".
- **Buttons are verbs** saying what happens: "Lắng lại", "Cho phép", "Ghép giọt nước", "Lưu", "Xóa lịch", "Sao chép", "Thử lại", never "OK".
- **Errors say what happened and what to do**, without blame: "Đây không phải chìa Lắng. Nếu bạn vừa mua giọt Lắng mới, hãy cập nhật ứng dụng."
- **No guilt, streak panic or exclamation marks.** A missed day is a plain fact ("chưa đạt"), never blame ("thất bại").
- **Time:** 24-hour ("21:30"), days T2 … CN, lengths "30 phút", "2 giờ", and "1g12" only in the chart.
- **Quotes** are credited: proverbs and folk verse, or Bác Hồ's words as credited text. Never a portrait (PRD §7).
- Exact strings are in [APP_FLOW](APP_FLOW.md) and on the boards; a new string goes into APP_FLOW first.
