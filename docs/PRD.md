# PRD: Lắng

> *Lắng lại, để thấy rõ.* A stone-coloured NFC pebble printed with a water drop ("the drop"), and an app that blocks distracting apps until you tap the drop again.

**Design principles:**
- **Culture-first and timeless.** Vietnamese craft, nature and wisdom; no trendy effects. Good design and real value for people.
- **Simple.** The fewest screens and choices that do the job. One block list, four tabs, no account, no subscription.

Status: **Approved 2026-12-03** (end of Phase 2).
- Updated 2026-12-03: iPhone first; Mac and Windows added as Later.
- Updated 2026-12-04 with the [grill decisions](grill/2026-12-03-v1-plan.md): no QR, schedules, one block list, Nhà mode in the MVP, prices and the 20M budget.
- Updated 2026-12-04 (design pass, [round 4](grill/2026-12-03-v1-plan.md#round-4-2026-12-04-the-design-pass)): the name is Lắng only, a brush-calligraphy wordmark, a 4th tab (Tiến bộ) and invite-only Nhóm bạn.
- Updated 2026-12-04 ([round 6](grill/2026-12-03-v1-plan.md#round-6-2026-12-04-one-line-a-quiet-card-and-nhóm-bạn-cut)): **Nhóm bạn cut from v1**, so there is no server; the drop's motif is one connected line; red appears once, as the seal on the card; the card is a picture and the poem; a calm story site.
- Updated 2026-12-05 (Phase 3 gate, [grill Q54–Q61](grill/2026-12-03-v1-plan.md#phase-3-gate-2026-12-05-keys-and-one-box)): only Lắng keys pair; the card is the spare key in one box for everyone; a **pilot of about 50 boxes**; a 4-digit **Mã bố mẹ** for parents; no spare drop for sale; the site stays on Cloudflare Pages with no database.
- Updated 2026-12-06 ([grill Q64–Q65](grill/2026-12-03-v1-plan.md#pilot-parent-code-and-hosting-2026-12-05)): **drops only**, up to 2 per phone (the card leaves the box and the app); bundle ID `vn.lang.app`.
- Updated 2026-12-04 ([round 5](grill/2026-12-03-v1-plan.md#round-5-2026-12-04-a-real-look-and-the-launch-steps)): the drop is a printed stone pebble, one stone palette, real-looking photos and a site hero; legal, build and test steps in [launch-steps.md](launch-steps.md).

Design concepts: [Lắng canvas](https://claude.ai/artifact/2K2SYqaMXi7MYBwuojtEci) (current look in the top row, "Bản hiện tại · màu đá"), [Lắng 3D](https://claude.ai/artifact/4Xzs7kqf6KffLvu7ac74fm) (older teardrop and jade look). Pre-order site: [`site/`](../site/index.html).

## 1. Problem
Young Vietnamese phone users lose hours a day to TikTok, Facebook, games and shopping apps and can't stop on willpower alone. Parents can't keep children off phones without fights.

Today they use:
- built-in Screen Time / Digital Wellbeing (easy to switch off)
- free apps like ScreenZen or Forest
- timed phone lock boxes
- an imported Brick (~1.5M VND + shipping, not sold in VN)

## 2. Users
- **Học (students):** students of every level who block their own phone. First priority.
- **Nhà (families):** parents who set schedules on their child's own iPhone. The parent keeps the drop and makes a 4-digit **Mã bố mẹ**, so only the parent can end a block early.
- **Teachers:** buy class sets and run the 21-day challenge. They don't control students' phones: each phone belongs to a family, and setting one up needs it in hand.
- **Not for (this version):** companies managing staff devices; remote control from another phone; kids on iPads (no NFC).

## 3. Goals and success
- **Validation window:** 2026-12-15 → 2027-01-11, one website with a Học and a Nhà angle.
- **Go:** ≥ 20 refundable pre-order deposits (50k VND each) from people outside friends and family. Then make the pilot of about 50 boxes.
- **Pivot if:** 8–19 deposits by 2027-01-12. Re-test one new angle for 2 more weeks.
- **Stop if:** < 8 deposits by 2027-01-12, or the iPhone technical spike fails.
- **After launch:** the ~50 pilot boxes sold by 2027-03-31, with feedback from at least 20 buyers. Then decide batch 2 (100–300 boxes) with the ~7.4M kept back ([cost model](research/cost-model.md)).

## 4. Features
| Feature | Priority | Done when |
| --- | --- | --- |
| Pair a Lắng key | Must | Holding a Lắng drop to the phone pairs it; up to 2 per phone (the second is a replacement drop, grill Q64). Only keys whose chip ID is on Lắng's list pair; any other tag shows "Đây không phải chìa Lắng" ([ADR 0002](adr/0002-only-lang-keys-pair.md)) |
| One block list | Must | Apps, categories and websites picked in Apple's picker; used by sessions and schedules; editable only when nothing is blocked |
| Start and stop by tap | Must | "Lắng lại", choose a length (until tapped / 30m / 1h / 2h), hold the drop; a tap on a paired drop ends it |
| Schedules | Must | Up to 3, each with days, start and end (overnight allowed); a schedule ends at its end time; a tap ends only today's run |
| Lắng block screen | Must | A blocked app shows the quote, "Để sau" and "Mở Lắng" (a notification that opens the scan) |
| Emergency unlock | Must | A 5-minute countdown, then everything unlocks; 3 per 4 weeks, refilled automatically; none in Nhà |
| Strict mode | Must | During every block the app can't be deleted (no setting). Switching off Lắng's Screen Time access counts as an emergency unlock and ends the streak |
| Tiến bộ tab | Must | Today against one daily goal, a 7-day chart with the goal line, total hours, best streak, and a streak towards 21 days ("Lòng bền"). The Lắng tab shows only one status line |
| Nhà mode | Must | Chosen at setup ("Cho con"): no emergency unlocks; ending a block early or changing the list, schedules or settings needs a parent's key or the **Mã bố mẹ** (4 digits, made on Setup 5; 5 wrong tries in a row switch the code off until a parent's key is used); a guide to set the same digits as the Apple Screen Time passcode |
| Help screens | Must | "Khóa chặt hơn" (Screen Time passcode), "Gỡ chặn hoàn toàn" (stuck blocks), "Mất chìa" (what to do without a key), "Hỗ trợ" (Zalo OA, with iPhone model, iOS and app version to copy) |
| Vietnamese UI, on-device only | Must | No account; all data stays on the phone |
| Share image | Should | "Chia sẻ" on the streak makes a 9:16 image (brush wordmark, streak, 21 circles) for Zalo, Facebook and TikTok |
| Android | Next | The same app from the shared code, after its own spike |
| Shortcuts automation guide | Later | Start and stop without opening the app |
| iOS screen-time stats (pickups, top apps) | Later | Needs a 5th extension and another Apple approval |
| Kid mode on the parent's phone | Later | |
| Child's iPhone via Family Sharing | Later | |
| Challenges and the clearing-pond game | Later | |
| Remote control from the parent's phone | Later | Needs accounts and a server |
| Nhóm bạn (friends) | Later | Cut from v1 in round 6: very likely a social network under Decree 147, which needs a company, phone verification and a server in Vietnam ([L13](launch-steps.md)). Revisit only with a company and a lawyer's view |
| Mac and Windows app | Later | Laptops have no NFC and the drop has no QR, so the unlock method is still to be decided |

## 5. Smallest version
- **The box:** **the drop, the only Lắng key** (grill Q64, 2026-12-06: the card is gone). It stays on the desk. It is the same box for everyone; in "Cho con" the parent keeps it. A replacement drop is sold separately and pairs as a second key (up to 2 per phone). A printed poem slip (paper, no chip) goes in the box with it (grill Q66).
  - ~~**The card**~~ (removed 2026-12-06, kept for the record) (54 × 85.6 mm, PVC with an NTAG213 inlay): the front is an ink picture of a water jar (lu nước) with a coconut-shell ladle under old eaves, with a small brush "LẮNG" (the temporary wordmark). The back has the 4-line poem, "Chủ tịch Hồ Chí Minh · 1951" and one seal. No App Store line, no 21-day pledge: the 21-day goal lives in the app. The picture is AI-made for now and labelled "Ảnh minh họa" in photos; a commissioned picture can replace it in January.
  - **The drop:** **one solid block**, a stock rounded-square NFC tag, ~45 × 45 mm, 5–10 mm thick, NTAG213, in stone colour, with no seam and nothing to assemble. The face follows the owner's reference board: the drop, its ripple, and one wide, soft **S-wave** that wraps the right end of the brush "LẮNG", sweeps under it and runs off the edge. The S stands for Vietnam's S-shaped land (*dải đất hình chữ S*). All in raised UV print; the wave is a soft height gradient (2.5D texture UV print from a greyscale height map), so real samples will be shallower than the photos. The photos are retouched from that AI board, so the main and front views look thicker than the real tag; the side view is slimmed to ~10 mm. No QR, no light, no port, no mould.
- **iPhone only** (iOS 16.4+, Expo SDK 58's minimum; the spike may raise it), with every Must feature.
- **Screens:** 11 of our own, plus the share image.
  - Setup: 4 screens, 5 for "Cho con".
  - 4 tabs: **Lắng · Tiến bộ · Lịch · Cài đặt**.
  - 2 sheets: the schedule editor and the emergency countdown.
  - iOS draws the NFC scan, the app picker and the block screen.
  - Full list: [grill](grill/2026-12-03-v1-plan.md#the-app-every-screen). Designs: [Lắng canvas](https://claude.ai/artifact/2K2SYqaMXi7MYBwuojtEci), rows "Ứng dụng v1".
- **Brand:** the word "Lắng" in Vietnamese brush calligraphy and the one-line motif ([`design/brand/lang-motif.svg`](../design/brand/lang-motif.svg)). The current wordmark is temporary: the brush "LẮNG" traced from the owner's reference board, as a bold cut for small sizes and print ([`lang-brush-temp.svg`](../design/brand/lang-brush-temp.svg): site, card, app, the drop's print face) and a full cut with its dry-brush streaks for large uses ([`lang-brush-temp-full.svg`](../design/brand/lang-brush-temp-full.svg)). An ông đồ writes the real one in January.
- **Colours:** stone, warm grey and charcoal; in the app, Huế dark wood for what you press (2026-12-09). Red (đỏ son) appears once: the hand-pressed seal on the card's back, temporary until the calligrapher's own seal in January. None on the drop, site or app. AI product photos say "Ảnh minh họa" until the samples are photographed in January.
- **No server.** The app runs entirely on the phone; the pre-order site is static on **Cloudflare Pages** (free, and shops are allowed; Vercel's free plan is for non-commercial use only and its Pro plan is $20 a month). Pre-orders go to a Google Form → Sheet with a VietQR deposit, so there is **no database**.

## 6. Prior art
| Product | Does well | Lacks (for VN) | Source |
| --- | --- | --- | --- |
| Brick ($59, A$91) | Polished device, strong brand, no subscription | Not sold in VN; ~1.5M VND + shipping; English only | [getbrick.com](https://getbrick.com/products/the-brick), [Tom's Guide](https://www.tomsguide.com/uk/phones/brick-review) |
| Bloom / Norma (~$39) | Cheaper premium device | Not in VN; Android support mixed | [Autonomous](https://www.autonomous.ai/en-PL/ourblog/brick-vs-bloom), [nor.ma](https://nor.ma/) |
| Unpluq (tag + subscription) | Has a family app where the tag unlocks the child's apps | Subscription; not in VN | [Unpluq Family](https://apps.apple.com/us/app/id6742550885) |
| Autonomous Key (~$9–20) | Very cheap device | In beta; unreliable scans reported | [TechCrunch](https://techcrunch.com/2026/07/27/this-9-key-physically-locks-your-most-addictive-apps/) |
| Foqos (iOS) / TapBlok, Lock (Android) | Free, open source, any $1 NFC sticker | DIY setup, English, no product to buy | [foqos.app](https://www.foqos.app/), [tapblok.com](https://tapblok.com/) |
| ScreenZen, AppBlock, Opal, Forest | Popular blocker apps | No physical trigger; Opal ~$100/yr; English-first | [Mindful Suite](https://www.mindfulsuite.com/reviews/best-app-blockers), [Lifestack](https://lifestack.ai/blog/app-blockers-for-android) |

- No Vietnamese-made NFC blocker found. Every corner was checked (telco parental apps, DIY, lock boxes, student phones, policy): [research/vn-market-scan.md](research/vn-market-scan.md).
- VN press has covered Brick ([Znews](https://znews.vn/thiet-bi-giup-cat-con-nghien-dien-thoai-post1618740.html), [Zing](https://lifestyle.zingnews.vn/gen-z-chi-tien-de-cai-nghien-dien-thoai-post1692863.html)).
- How Brick, Bloom, Opal and Foqos work and what users complain about: [research/app-patterns.md](research/app-patterns.md).

## 7. Out of scope
- Accounts, logins, cloud sync or any server for the app.
- Subscriptions or in-app purchases.
- More than one block list, allow-only lists, or modes.
- QR codes on the drop or the card.
- Pairing NFC tags that aren't Lắng keys (stickers, bus or hotel cards).
- A linked parent or teacher account that sets up or blocks another phone remotely (reviewed at the Phase 3 gate: needs a server and sends children's data off the phone; the parent's keys do this job).
- Communities, groups, leaderboards, chat or feeds, including the invite-only Nhóm bạn (cut in round 6). Sharing is the 9:16 image only.
- Ads, selling or sharing user data.
- Lucky draws or prize draws (registration needed). Only guaranteed rewards.
- Companies and schools managing many devices.
- Selling outside Vietnam (US/AU needs a patent attorney first).
- Quotes from modern authors still under copyright. Use proverbs, folk verse, old poems, or our own lines.
- Portraits or any likeness of national leaders. Bác Hồ's teachings appear only as credited text on cards and in the app, never in the logo, trademark, box front or paid ads.

## 8. Risks and open questions
- **Technical:** iOS Screen Time schedules are the top complaint about every blocker. The spike tests schedule timing first. Facts and libraries: [research/ios-build-facts.md](research/ios-build-facts.md). iPads have no NFC, so they aren't supported.
- **No Mac:** iPhone builds go through EAS (development signing) with Codemagic as backup.
- **Apple approval:** the App Store and TestFlight need Family Controls (Distribution) approval for the app and each of its 3 extensions, which can take weeks. Apply as soon as the developer account is active.
- **Legal / IP:**
  - Brick's US patents and our design rules: [research/patents-and-ip.md](research/patents-and-ip.md).
  - File the **word** "Lắng" as a trademark (class 9) via VNeID before 2026-12-31 (~1.19M); search IP Vietnam's database first.
  - The calligraphy logo is the ông đồ's work: get a signed note that lets us use it as our logo. A logo trademark can wait until sales justify it.
  - **Selling:** register the hộ kinh doanh and get the e-commerce notification confirmed before taking deposits; the pre-order terms list the 12 items of the consumer law (Art. 37). Box label per Decree 37/2026 (producer, importer, origin, specs). Steps and sources: [launch-steps.md](launch-steps.md).
  - **Nhóm bạn and Decree 147/2024:** cut from v1 (round 6). A feature where users share information with each other is very likely a social network, which needs a legal entity, a notification, phone verification and a server in Vietnam; a hộ kinh doanh can't meet that ([L13](launch-steps.md)).
- **Children:** children's data stays on the device.
- **Nhà limits:** the parent must hold the child's phone to type the code; there is no control from the parent's own phone. On iOS older than 26.4 a child can still switch Lắng off in Settings; Lắng shows it the next time it opens but can't warn the parent at once.
- **Privacy:** VN personal data law in force since 2026-01-01. The app sends nothing off the phone. The pre-order form collects name, phone and address with a separate consent tick ([L5](launch-steps.md)).
- **Copying:** only Lắng keys pair, so a sticker doesn't work. Someone with a special clone chip can still copy one key's ID (Brick has the same limit); the registered word mark is our tool against copies sold on Shopee. Our edge is brand, design, Vietnamese UX and distribution.
- **Tết (6 Feb 2027):** factories and print shops close. Order the drops on "go", print by ~01-28, promise delivery late February. See [launch-plan.md](launch-plan.md).
- **Hardware:** the user sources the drop in January from samples (and the printed poem slip); NFC must read through the drop's thickness (test T1).
- **Small batch:** at ~50 boxes each costs ~66k instead of ~40k, and a drop supplier may insist on 100 pieces. The pilot loses about 4.6M in cash by design: it buys feedback and videos.
- **Test devices:** the user's iPhone 13 on iOS 18. Test on more iPhones before the batch.

## 9. Price and budget
- **Prices:**
  - Hộp Lắng: **249,000** (early 199,000 for depositors), decided 2026-12-05 (grill Q63).
  - Class order: 199,000 each for 10 or more.
  - Deposit: 50,000, refundable.
- **Budget:** **20M VND** at most. The pilot spends ~12.6M: ~5.1M online in December, ~5.9M in January for about 50 boxes and the calligraphy (only on "go", including an allowance if the supplier's minimum is 100 drops), ~1.6M for boosts, thank-you gifts and posting the gift boxes. About 7.4M is kept for batch 2 ([cost model](research/cost-model.md)).
- **Running cost:** ~3.8M a year (Apple, domain, builds). We keep the app working at least 3 years after the last box sold. If only the pilot ever sells, that promise costs about 7.6M more.
- **Detail:** [research/cost-model.md](research/cost-model.md); tasks and dates in [launch-plan.md](launch-plan.md).
