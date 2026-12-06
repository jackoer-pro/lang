# Launch steps: legal, build and test (December 2026 → February 2027)

Checked 2026-12-04. Dates fit the [launch plan](launch-plan.md); prices come from [vn-launch-costs](research/vn-launch-costs.md).
- **✓ text**: I read the law or decree text itself, from the official gazette or a full-text copy.
- **summary**: only a law firm's or newspaper's summary was readable. Check these before relying on them.
- This is a plan, not legal advice.

## What this changes in the plan
1. **The hộ kinh doanh is registered in December (12-07), not January.** The pre-order site may take orders only after the province confirms its e-commerce notification (L4), and that needs the household business certificate. The 100k moves from January to December; the 20M total is unchanged (`cost_model.py`: 19.54M).
2. **Deposits open only once that confirmation arrives.** If it isn't back by 12-15, the site opens with "Báo tôi khi mở đặt trước" sign-ups (no order, no money), and deposits switch on the day it arrives.
3. **Nhóm bạn is out of v1** (decided 12-04, round 6, L13). Under Decree 147 it is very likely a social network, which a hộ kinh doanh can't run.
4. **The box label follows Decree 37/2026**, which replaced Decree 43/2017 and 111/2021 on 23/01/2026.

## 1. Legal steps

| # | By | Step | Where | VND | Law (source) |
| --- | --- | --- | --- | --- | --- |
| L1 | 12-05 | Check your VNeID is **level 2** and works from abroad. Choose the business address: the family address in VN (get the owner's written OK if it isn't yours) | VNeID app | 0 | Decree 168/2025 ([luatvietnam](https://luatvietnam.vn/doanh-nghiep/quy-dinh-ve-dang-ky-ho-kinh-doanh-tu-ngay-01-7-2025-theo-nghi-dinh-168-561-103063-article.html)) · summary |
| L2 | **12-07** | **Register the hộ kinh doanh online.** Name e.g. "Hộ kinh doanh Lắng"; main line **4791** (bán lẻ theo yêu cầu đặt hàng qua bưu điện hoặc internet). About 3 working days; the certificate comes with the tax code | [dichvucong.gov.vn](https://dichvucong.gov.vn) → the commune (UBND xã/phường) | 50k–300k (100k in Hà Nội) | Decree 168/2025, amended by 296/2026 ([MISA guide](https://sme.misa.vn/342881/huong-dan-dang-ky-ho-kinh-doanh-tu-a-z-cap-nhat-2026/), [fee](https://luatvietnam.vn/tin-van-ban-moi/le-phi-dang-ky-kinh-doanh-2026-tai-ha-noi-186-110816-article.html)) · summary |
| L3 | 12-07 | **One bank account only for Lắng**, used for VietQR or payOS deposits, so every sale and refund is traceable | Your bank's app | 0 | Good practice for the yearly revenue report (L11) |
| L4 | **12-10** | **E-commerce notification for the pre-order site** ("thông báo nền tảng TMĐT kinh doanh trực tiếp có chức năng đặt hàng trực tuyến"): form Mẫu 01, Phụ lục II. No document is needed for our goods (not a conditional business line). The **province (UBND cấp tỉnh)** confirms, about 3 working days by agency guides. Then put the confirmation badge in the site footer. Changes (name, domain, terms) must be re-filed within 20 working days | [Cổng dịch vụ công quốc gia](https://dichvucong.gov.vn) or [dichvucong.moit.gov.vn](https://dichvucong.moit.gov.vn) | 0 (no fee in the decree) | Law 122/2025; Decree 248/2026 **Art. 23–24** ✓ text ([Art. 23](https://hethongphapluat.com/nghi-dinh-248-2026-nd-cp-huong-dan-luat-thuong-mai-dien-tu/dieu-23), [Art. 24](https://hethongphapluat.com/nghi-dinh-248-2026-nd-cp-huong-dan-luat-thuong-mai-dien-tu/dieu-24)) |
| L5 | 12-10 | **The site's legal pages, ready before L4:** (a) "Điều khoản đặt trước" with all 12 items of Art. 37(1) (see the list below); (b) the buyer reads the terms and ticks an **unticked** "Tôi đồng ý"; (c) a confirmation page the buyer can **download** (Art. 38(1)); (d) a privacy notice and a separate consent tick for name, phone and address. All in Vietnamese. With the planned Google Form (grill Q18): put the full terms in the form, make the consent question required, and turn on "Send respondents a copy of their response" to meet (c) | I write; you check | 0 | Consumer law 19/2023 **Art. 37–38** ✓ text ([Art. 37](https://hethongphapluat.com/luat-bao-ve-quyen-loi-nguoi-tieu-dung-2023/dieu-37), [Art. 38](https://hethongphapluat.com/luat-bao-ve-quyen-loi-nguoi-tieu-dung-2023/dieu-38)); data law 91/2025 + Decree 356/2025 ([EY](https://www.ey.com/vi_vn/technical/tax/tax-and-law-updates/nghi-dinh-so-356-2025-nd-cp-quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-luat-bao-ve-du-lieu-ca-nhan)) · summary |
| L6 | **12-15** | **Pre-orders open, only if L4 is confirmed.** Otherwise sign-ups only (see change 2) | — | — | Decree 248 Art. 23(1): "phải được xác nhận thông báo trước khi vận hành nền tảng" ✓ text |
| L7 | From 12-15 | **Rules for posts and ads:** keep "Ảnh minh họa" on every AI photo until real photos exist; no "tốt nhất", "số một" or "duy nhất"; no price or quality comparison with Brick unless you hold documents that prove it; no Bác Hồ quote, image or name in any ad; mark boosted posts and creators' posts as ads; get written OK from anyone filmed | Facebook, TikTok, Zalo | 0 | Advertising law 2012 as amended by **75/2025** (from 01/01/2026): Art. 8 (k.5 leaders' dignity, k.8 a person's image, k.9 misleading design, k.10 comparisons), Art. 19, Art. 23 k.2đ ([law 75/2025](https://luatvietnam.vn/thuong-mai/luat-quang-cao-sua-doi-2025-so-75-2025-qh15-404208-d1.html), [Tạp chí Tòa án](https://tapchitoaan.vn/index.php/mot-so-diem-moi-dang-chu-y-cua-luat-quang-cao-sua-doi-bo-sung-nam-202515012.html)) · summary |
| L8 | **12-31** | Trademark, already planned: search IP Vietnam's database, then file the **word** "Lắng", class 9, via VNeID | VNeID → IP Vietnam | 1,190,000 | [HDS Law](https://hdslaw.vn/dich-vu/dang-ky-nhan-hieu/), [mondayvietnam](https://mondayvietnam.com/mien-100-le-phi-dang-ky-nhan-hieu-qua-vneid-tu-ngay-1-4-2026/) · summary |
| L9 | 12-20 → January | **Buying and importing the pebble:** (a) ask the supplier to label the outer bag or carton with product name, "Made in China" and the factory's name and address (needed at customs); (b) buy through an agent "chính ngạch", with the invoice in the hộ kinh doanh's name, and keep the invoice and customs papers; (c) VAT on small express parcels is no longer waived (since 18/02/2025); agents usually include it in their per-kg price; (d) no hợp quy certificate or declaration is needed: the 13.56 MHz RFID entry covers tags "chỉ áp dụng đối với loại thẻ có nguồn điện" (only tags with their own power source), and our tag is passive | Supplier, agent | In the 22k per drop | Decree 37/2026 Art. 42(2) ✓ text ([Ch. 4 §2](https://hethongphapluat.com/nghi-dinh-37-2026-nd-cp-huong-dan-luat-chat-luong-san-pham-hang-hoa/chuong-4/muc-2)); Decision 01/2025/QĐ-TTg ([Tạp chí Công Thương](https://tapchicongthuong.vn/ngung-mien-thue-hang-nhap-khau-duoi-1-trieu-dong-gui-qua-chuyen-phat-nhanh-132033.htm)) · summary; Circular 29/2025/TT-BKHCN, Appendix II item 4.2 ✓ text ([PDF](https://www.qtsc.com.vn/uploads/files/2025/12/30/29_2025_TT-BKHCN_680684.pdf)) |
| L10 | ~01-20 (before printing) | **The box label** (the box, because the pebble is too small): see the label text below. Show the same content on the site and the Shopee listing | Sticker on the kraft box | In the 3k sticker | Decree 37/2026 Art. 36–37, 39, 41(5), 42(1), 44(2), 47, 49(2) ✓ text ([Ch. 4 §1](https://hethongphapluat.com/nghi-dinh-37-2026-nd-cp-huong-dan-luat-chat-luong-san-pham-hang-hoa/chuong-4/muc-1), [§2](https://hethongphapluat.com/nghi-dinh-37-2026-nd-cp-huong-dan-luat-chat-luong-san-pham-hang-hoa/chuong-4/muc-2)); [EY](https://www.ey.com/vi_vn/technical/tax/tax-and-law-updates/yeu-cau-ghi-nhan-cap-nhat-theo-nghi-dinh-37-2026-nd-cp) |
| L11 | **31/01/2027** | **Tax:** file the yearly revenue report for 2026 on eTax Mobile. Below 1 billion a year there is no VAT or PIT and no e-invoice, but the report is still due. Keep a simple sales book; record deposits as advances, not sales, and ask the commune tax team if unsure | eTax Mobile | 0 | Decree 141/2026 ([text](https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-dinh-so-141-2026-nd-cp-nang-nguong-doanh-thu-khong-phai-chiu-thue-len-1-ty-dong-119260504154326455.htm), [VOV](https://vov.gov.vn/chinh-thuc-nang-nguong-doanh-thu-mien-thue-voi-ho-kinh-doanh-len-1-ty-dong-dtnew-1142280)); [VCCI guide](https://www.vcci.com.vn/news/huong-dan-ke-khai-va-nop-thue-cho-ho-ca-nhan-kinh-doanh-tu-nam-2026) · summary |
| L12 | February | **Shopee shop:** Shopee verifies sellers' identity from 01/01/2027 and must show the label content on each listing; it withholds 1.5% tax, refundable at ≤ 1 billion | Shopee Seller Centre | Fees in vn-launch-costs | Decree 248/2026 ([summary](https://hethongphapluat.com/phap-luat/chinh-sach-phap-luat/siet-chat-quan-ly-livestream-va-san-ngoai-nghi-dinh-2482026nd-cp-huong-dan-luat-thuong-mai-dien-tu-co-hieu-luc-tu-0172026.html)); Decree 37 Art. 41(6) ✓ text |
| L13 | Decided 12-04 | **Nhóm bạn is cut from v1** (the user's decision, round 6). Nhóm bạn lets users share a nickname and streak with each other. Decree 147 defines a social network as an app with "dịch vụ, công cụ cho phép người sử dụng dịch vụ cung cấp, trao đổi, tương tác, chia sẻ thông tin với nhau" (Art. 3(25)). Domestic social networks must be run by an organisation with legal-entity status (tư cách pháp nhân) and must hold a licence or a confirmed notification (Art. 24(6)). A hộ kinh doanh has no legal-entity status. They must also store each user's name, date of birth and VN phone number, verify accounts by phone, and have parents register under-16s (Art. 27(3)), and keep at least one server in Vietnam (Art. 27(2)(e)), which a Cloudflare Worker doesn't meet. That conflicts with "no account, no phone". So v1 ships without it. The 9:16 share image already lets people show friends on Zalo and Facebook, which handle verification. Revisit with a company and a lawyer's view | — | 0 now | Decree 147/2024 ✓ text ([Công báo PDF](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2024/11/43155/52693-1-20241261-1262147-2024-nd-cp.pdf)) |

**The pre-order site itself** is a commerce site ("trang thông tin điện tử cung cấp dịch vụ chuyên ngành"), so Decree 147 needs no licence for it (Art. 24(2)(a), ✓ text). It must not republish news ("thông tin tổng hợp"); our own posts are fine.

**Data law:** household and micro businesses are exempt from appointing data-protection staff and filing impact assessments. The exemption does not apply if they process sensitive data, sell data processing, or have data on 100,000+ people. We do none of these (EY summary of Decree 356/2025; I couldn't read the article itself).

### The 12 items the pre-order terms must state (Art. 37(1), ✓ text)
1. Seller name, address, phone, Zalo.
2. Tax code (from the household business certificate).
3. The product: size, what it is, origin, what it does, price.
4. Shipping cost.
5. Payment method and deadline; delivery time, place and method ("giao hàng sau Tết, cuối tháng 2"); return and exchange terms.
6. How long the offer is valid.
7. Fees, VAT and other costs (none on top of the price; shipping shown).
8. How to use it, and the warranty (a faulty drop is replaced free for 1 year).
9. The buyer's rights under Art. 38(3): if any item is missing or wrong, the buyer may cancel within 30 days at no cost, and the seller refunds within 30 days.
10. How to return, or cancel the order.
11. How complaints are received and answered (Zalo OA, within 1 business day).
12. Proposed deposit text: **"Hoàn cọc 100% trong 7 ngày khi bạn yêu cầu, bất cứ lúc nào trước khi nhận hàng. Nếu Lắng không sản xuất, cọc được hoàn tự động."** This is a business choice; the law's floor is item 9.

### Box label text (Decree 37/2026, ✓ text)
- **Name, the largest text on the label** (Art. 43): "Giọt Lắng · thẻ NFC chặn ứng dụng"
- **Producer and importer**, both named for imported goods (Art. 44(2)): "Nhà sản xuất: [factory name, address]" and "Nhập khẩu và phân phối: Hộ kinh doanh Lắng, [address], MST [tax code]"
- **Origin, not abbreviated** (Art. 39(1), 47(2)): "Xuất xứ: Trung Quốc"
- **Basic technical specs, required for electronic goods** (Art. 49(2)): "Thẻ NFC thụ động NTAG213, 13,56 MHz, không pin · 45 × 45 × [độ dày] mm · nhựa [ABS/epoxy]"
- **Annex I items for this goods group, as best I could find:** "Năm sản xuất: 2027", "Hướng dẫn: tải ứng dụng Lắng trên App Store", "Cảnh báo: không để trẻ nhỏ ngậm, nuốt". I couldn't read Annex I itself, so check this row against it before printing.
- **Contrast:** dark text on a light background (Art. 38).

## 2. Build steps

| # | By | Step | VND | Notes |
| --- | --- | --- | --- | --- |
| B1 | 12-07 | Enrol in the Apple Developer Program as an individual | 2,299,000 | Already in the plan |
| B2 | 12-07 | Register **4 bundle IDs**: `vn.lang.app`, `vn.lang.app.ActivityMonitorExtension`, `vn.lang.app.ShieldAction`, `vn.lang.app.ShieldConfiguration` (grill Q65; checked in the step 2 prebuild), and the App Group `group.vn.lang.app`. Step by step: `scripts/signing-guide.sh`. Capabilities: Family Controls on all 4, NFC Tag Reading on the app, App Groups on all 4. **File the 4 Family Controls (Distribution) requests** the same day | 0 | Approval can take weeks, and TestFlight can't start without it ([Apple](https://developer.apple.com/documentation/familycontrols/requesting-the-family-controls-entitlement)) |
| B3 | 12-07 → 12-14 | **iPhone spike** with the 12 coins on your iPhone 13 / iOS 18. The coins' chip IDs go on a **development-only key list** that the App Store build never contains (Q54). Development builds: EAS development profile with local credentials (eas-cli ≥ 18.6.0), Codemagic as backup. Try `react-native-device-activity` first, `expo-app-blocker` as fallback (order swapped at the Phase 3 gate, [ADR 0001](adr/0001-expo-with-a-screen-time-library.md)), plus `react-native-nfc-manager` and the strict-mode patch | 0 (EAS free tier; Starter ~500k/month only if the free queue is too slow) | Passes when the spike checks below pass. A fail is a **stop** (PRD §3) |
| B4 | 12-15 → 12-31 | Phase 3 docs: APP_FLOW, TECH_STACK, FRONTEND_GUIDELINES, BACKEND_STRUCTURE, IMPLEMENTATION_PLAN (the PRD is done) | 0 | With Nhóm bạn out, there is no backend: BACKEND_STRUCTURE becomes "none, all on device" |
| B5 | 01-02 → 01-25 | Build in plan order: setup → block and unblock → schedules → block screen → emergency → Tiến bộ → Nhà → help screens → share image | 0 | Each step uses the expect checklist |
| B6 | When B2 is approved | Switch to distribution signing. **TestFlight internal** (you; no review), then an **external group** with a public link (one short Beta App Review) for 10–20 testers with different iPhones | 0 | [TestFlight](https://developer.apple.com/testflight/) |
| B7 | 01-25 | Feature freeze; only fixes from TestFlight after this | 0 | |
| B8 | ~02-01 | **Submit to App Review:**<br>• Free; available in Vietnam only.<br>• Vietnamese name, subtitle, description and keywords; screenshots from the app boards.<br>• Privacy policy URL and support URL (Zalo OA).<br>• App Privacy: "Data Not Collected" (true without Nhóm bạn and without analytics).<br>• Age rating questionnaire.<br>• Export compliance: HTTPS only, so `ITSAppUsesNonExemptEncryption = NO`.<br>• Review notes: a 1-minute video of pairing, blocking and unblocking, with a real drop and card, and an offer to mail a set: only Lắng keys pair, so a sticker won't work for the reviewer (Q54). This is a rejection risk; answer within a day if asked | 0 | [Review guidelines](https://developer.apple.com/app-store/review/guidelines/), [privacy details](https://developer.apple.com/app-store/app-privacy-details/), [encryption](https://developer.apple.com/documentation/security/complying-with-encryption-export-regulations) |
| B9 | ~02-10 | Release manually, before the boxes ship in late February. This leaves room for one or two rejections | 0 | |
| B10 | After launch | Weekly: crashes (TestFlight / Xcode Organizer), Zalo OA questions | 0 | |

## 3. Test list

**Devices.** The build is checked on your iPhone 13 / iOS 18 every time. Then we look for TestFlight testers with:

| Model | Why |
| --- | --- |
| iPhone 11 or XR | Oldest common model |
| iPhone SE (2nd or 3rd generation) | Small screen, Touch ID, different NFC antenna position |
| A mini (12 or 13) | Small screen |
| A 14 or 15 | Mid-range of current models |
| A 16 or 17 | Newest models |
| One Pro Max | Largest screen |

**iOS versions:** 16.4 (the PRD minimum, set by Expo SDK 58; the spike may raise it), 17, 18, 26 and 27 (current since [14/09/2026](https://9to5mac.com/2026/09/09/apple-confirms-ios-27-release-date-september-14/)).

| ID | Area | Test | Passes when |
| --- | --- | --- | --- |
| T1 | NFC through the pebble | 20 taps with each supplier's sample: no case, a thin case, a thick case | ≥ 19 of 20 read within 2 s, on ≥ 4 different iPhones (before ordering the pilot batch) |
| T2 | Pairing | Pair the drop and the card, try a 3rd Lắng key, try a sticker and a bus card | The 3rd key is refused ("Tối đa 2 chìa"); a sticker or bus card shows "Đây không phải chìa Lắng" and never unlocks |
| T3 | Block and unblock | Start, open a blocked app, tap to end | The shield appears within 2 s; a tap ends it; the list can't be edited during a block |
| T4 | Schedule timing | Start and end with the phone locked, in Low Power Mode, after a reboot, overnight (22:00 → 06:00) | Within ±1 minute; a tap ends only today's run |
| T5 | Escapes | During a block: delete the app, turn off Lắng's Screen Time access, change the date and time, reboot, airplane mode, offload the app | Delete and offload are blocked; switching access off counts as an emergency and ends the streak; date changes don't unlock or add streak days; reboot and airplane mode change nothing |
| T6 | Emergency | Use "Mở khẩn cấp" | 5-minute countdown, then all unlocked; 3 per 4 weeks, refilled; none in Nhà |
| T7 | Block screen | Open a blocked app | Quote, "Để sau", "Mở Lắng"; the notification opens the scan (iOS 18); direct open on iOS 26.5+ |
| T8 | Nhà | Try changing the list, schedules and settings without the parent's drop | Refused; the passcode guide matches that iOS version's Settings path |
| T9 | Tiến bộ | Cross midnight, change time zone, simulate 21 days (development build) | Today, 7-day chart, totals and streak are right; "Lòng bền" reaches 21/21 |
| T10 | Share image | Share to Zalo, Facebook, TikTok | 9:16, brush wordmark, correct streak |
| T11 | Uninstall | Uninstall during and after a block | No stuck shields; if stuck, the "Gỡ chặn hoàn toàn" steps clear it |
| T12 | Battery | 24 hours with 3 schedules | Lắng under 2% in Settings › Battery; no crashes in TestFlight |
| T13 | Accessibility | Largest text size, VoiceOver | Nothing cut off; Vietnamese labels read out; contrast ≥ 4.5:1 |
| T14 | Other blockers | Opal or ScreenZen also installed | Lắng still shields its apps |
| T15 | Offline | Airplane mode from first launch | Everything works (on-device only) |
| W1 | Pre-order site | Form → terms → unticked "Tôi đồng ý" → VietQR → confirmation | The confirmation can be downloaded; the 12 items are shown |
| W2 | Pre-order site | 375 px and 1440 px wide | No sideways scroll; footer shows seller details and, after L4, the badge; no console errors |

**Spike pass (12-14):** T1 with the coins, T3, T4, T5 (delete and Screen Time access) and T7, on the iPhone 13 / iOS 18.
