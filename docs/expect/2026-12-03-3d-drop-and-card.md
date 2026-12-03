# Expect: 3D drop + printable Lời Bác card

**Request (user's words):** "For the design for card and the block use 3D visual to make one so that I can generally know what to look for. Keep it beautiful, traditional, concise, easy to print."

**Agreed answers (2026-12-03):**
- 3D style: a turnable 3D model (exact sizes; the card shows the real print artwork).
- Drop: "just one material which is affordable and easy to maintain". Chosen: **resin tinted men ngọc (celadon)**. It's waterproof and wipes clean, won't break or crack, and the chip is sealed inside.
- Card size: **bank-card, 85.6 × 54 mm** (portrait).
- Card: the **Lời Bác** card only (front: "Không có việc gì khó"; back: "Lòng bền 21 ngày").

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | Open the "Lắng 3D" page | Drop and card in 3D at true relative scale (drop 45 mm tall, card 85.6 × 54 mm); drag or touch to turn | Playwright screenshot at 1440 px; 0 console errors | ✅ published at https://claude.ai/artifact/4Xzs7kqf6KffLvu7ac74fm (v1). Scene built in mm; a drag rotates the view (`desk-dragged.png`); console errors: none |
| 2 | Look at the drop | One material only: celadon-tinted translucent resin with the round NFC chip visible inside its widest part | Screenshot | ✅ one resin material; chip clearly visible from the side (`desk-dragged.png`), faint from the front, as it would be in tinted resin |
| 3 | Tap "Lật thẻ" (flip card) | Front: Làng Sen scene, the 4-line poem, "Chủ tịch Hồ Chí Minh · 1951", red seal. Back: "Lòng bền 21 ngày", 21 circles, Ký tên, QR area | Screenshots of front and back | ✅ `desk-stage.png` (front), `desk-flipped.png` (back + drop's QR back); label reads "Thẻ: mặt sau · Giọt: lưng có mã QR" |
| 4 | Read beside the model | A short "Hỏi nhà cung cấp" (what to ask the supplier) list for the drop and the card: size, material, chip, chip position, no metal, QR, finish, test on arrival | Text present in the page source | ✅ rows: Kích thước, Vật liệu, Chip, Mã QR, Không kim loại, Hoàn thiện / Khổ, Chất liệu, In, Mã QR, Màu; plus 4 arrival checks |
| 5 | Open the print file | 2-page PDF: trim 54 × 85.6 mm, 3 mm bleed, crop marks, TrimBox/BleedBox set, ~~fonts embedded~~ **text outlined** (no fonts needed), no text under 7 pt | `pdfinfo -box`, `pdffonts`, font-size scan | ✅ 2 pages; TrimBox 153.07 × 242.65 pt = 54.0 × 85.6 mm; BleedBox +3 mm; crop marks measured at 10.9 / 64.9 mm (±0.1 px rounding); `pdffonts` lists 0 fonts (all outlined); 18 card lines, smallest 7.1 pt, all inside the border |
| 6 | The page at 375 px and 1440 px | Fits, no sideways scroll; text readable | Playwright `scrollWidth <= innerWidth` + screenshots | ✅ scrollWidth = innerWidth at 375, 700 and 1440 |
| 7 | The Lắng design board | Unchanged (not republished) | No publish to the board's URL this round | ✅ only the new artifact was published |

**Changed from the agreement (better for printing):**
- Text is converted to outlines instead of embedding fonts.
- The *unique* QR moved to the back of the drop (printed by the NFC supplier as "UID QR"), so every card is identical and is simple bulk printing.

**Evidence:**
- Screenshots: `/tmp/claude-0/-home-user/37c4453b-fa42-590f-8a86-0685b604320e/scratchpad/lang3d/shots/`
- Print files: `design/print/`
