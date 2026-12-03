# PRD: Lắng

> *Lắng lại, để thấy rõ.* A water-drop NFC tag and an app that blocks distracting apps until you tap the drop again.

**Design principle:** culture-first and timeless. Vietnamese craft, nature and wisdom; no trendy effects. Good design and real value for people.

Status: **Approved 2026-12-03** (end of Phase 2). Updated 2026-12-03: iPhone first; Mac and Windows added as Later. Design concepts: [Lắng canvas](https://claude.ai/artifact/2K2SYqaMXi7MYBwuojtEci).

## 1. Problem
Young Vietnamese phone users lose hours a day to TikTok, Facebook, games and shopping apps and can't stop on willpower alone. Parents can't keep small children off phones and tablets without fights.
Today they use built-in Screen Time / Digital Wellbeing (easy to switch off), free apps like ScreenZen or Forest, timed phone lock boxes, or import Brick (~1.5M VND + shipping, not sold in VN).

## 2. Users
- **Lắng · Học (students):** students of every level who block their own phone. First priority.
- **Lắng · Nhà (families):** parents who block apps on their child's phone or tablet, or hand their own phone to a small child in kid mode. The parent keeps the drop, so the drop is the key.
- **Not for (this version):** companies managing staff devices; remote control from another phone.

## 3. Goals and success
- **Validation window:** 2026-12-08 → 2027-01-04 (4 weeks), with one pre-order page per edition.
- **Success signal:** ≥ 50 refundable pre-order deposits (50k VND each) from people outside friends and family, across both editions.
- **Pivot if:** 15–49 deposits by 2027-01-05. Re-test one new angle for 2 more weeks.
- **Stop if:** < 15 deposits by 2027-01-05, or the iPhone technical spike fails (Android gets its own spike before its release).
- **After launch:** 500 units sold in VN by 2027-06-30.

## 4. Features
| Feature | Priority | Done when |
| --- | --- | --- |
| Pick apps to block | Must | User picks apps on iPhone (Apple's picker) and Android (installed-app list) |
| Tap the drop to start / stop blocking (NFC) | Must | A tap toggles blocking; only drops paired to this phone work |
| QR code fallback | Must | Scanning the QR on the drop or card does the same as a tap (for phones and iPads without NFC) |
| Lắng block screen | Must | Opening a blocked app shows our screen: brand, a quote, "tap the drop to continue" |
| Vietnamese UI, on-device only | Must | No account, no server; all data stays on the phone |
| Kid mode on the parent's phone | Should | Parent taps the drop to hand the phone over: only allowed apps open until the parent taps again |
| Child's own iPhone (Family Sharing) | Should | Parent approves with their Apple ID; the child can't remove the app or the block |
| Child's Android phone | Should | Block settings and uninstall are behind the parent's PIN |
| Challenges and the clearing-pond game | Should | Adult sets a goal (e.g. 7 days × 1 hour); the pond clears as the child keeps it; the promised gift is shown at the end |
| Focus stats | Should | Shows time blocked per day and week |
| Remote control from the parent's phone | Later | Needs accounts and a server |
| Group challenges with friends, referral | Later | |
| Website blocking | Later | |
| Mac and Windows app | Later | Blocks apps and websites on a laptop. Start and stop by showing the drop's QR to the webcam (laptops have no NFC). Syncing with the phone needs accounts and a server |

## 5. Smallest version
- The water-drop tag (NFC + QR) and a quote card. The user designs and sources both.
- **iPhone first:** the first release is iPhone only (iOS 16+), with the four Must features. Android follows in the next release from the same shared code. Mac and Windows come later.
- Kid mode and challenges come in the next release, but both editions are tested in the pre-order pages.

## 6. Prior art
| Product | Does well | Lacks (for VN) | Source |
| --- | --- | --- | --- |
| Brick ($59, A$91) | Polished device, strong brand, no subscription | Not sold in VN; ~1.5M VND + shipping; English only | [getbrick.com](https://getbrick.com/products/the-brick), [Tom's Guide](https://www.tomsguide.com/uk/phones/brick-review) |
| Bloom / Norma (~$39) | Cheaper premium device | Not in VN; Android support mixed | [Autonomous](https://www.autonomous.ai/en-PL/ourblog/brick-vs-bloom), [nor.ma](https://nor.ma/) |
| Unpluq (tag + subscription) | Has a family app where the tag unlocks the child's apps | Subscription; not in VN | [Unpluq Family](https://apps.apple.com/us/app/id6742550885) |
| Autonomous Key (~$9–20) | Very cheap device | In beta; unreliable scans reported | [TechCrunch](https://techcrunch.com/2026/07/27/this-9-key-physically-locks-your-most-addictive-apps/) |
| Foqos (iOS) / TapBlok, Lock (Android) | Free, open source, any $1 NFC sticker | DIY setup, English, no product to buy | [foqos.app](https://www.foqos.app/), [tapblok.com](https://tapblok.com/) |
| ScreenZen, AppBlock, Opal, Forest | Popular blocker apps | No physical trigger; Opal ~$100/yr; English-first | [Mindful Suite](https://www.mindfulsuite.com/reviews/best-app-blockers), [Lifestack](https://lifestack.ai/blog/app-blockers-for-android) |

No Vietnamese-made NFC blocker found. Every corner checked (telco parental apps, DIY, lock boxes, student phones, policy): [research/vn-market-scan.md](research/vn-market-scan.md). VN press has covered Brick ([Znews](https://znews.vn/thiet-bi-giup-cat-con-nghien-dien-thoai-post1618740.html), [Zing](https://lifestyle.zingnews.vn/gen-z-chi-tien-de-cai-nghien-dien-thoai-post1692863.html)).

## 7. Out of scope
- Accounts, logins, cloud sync or any server.
- Ads, selling or sharing user data.
- Lucky draws or prize draws (registration needed). Only guaranteed rewards.
- Companies and schools managing many devices.
- Selling outside Vietnam (US/AU needs a patent attorney first).
- Quotes from modern authors still under copyright. Use proverbs, folk verse, old poems, or our own lines.
- Portraits or any likeness of national leaders. Bác Hồ's teachings appear only as credited text on cards and in the app, never in the logo, trademark, box front or paid ads.

## 8. Risks and open questions
- **Technical:** one shared app, two native blocking engines. Odds, test environments and the spike's pass criteria: [research/platforms.md](research/platforms.md). iPads have no NFC, so the QR fallback is required for kids on iPads.
- **No Mac:** iPhone builds go through a cloud build service; rent a cloud Mac for debugging if needed.
- **Legal / IP:** Brick's US patents and our design rules: [research/patents-and-ip.md](research/patents-and-ip.md). File the "Lắng" trademark (word + drop logo, class 9) via VNeID before 2026-12-31 while it's free; search IP Vietnam's database first. Vietnamese label on the box.
- **Children:** keep children's data on the device. Google Play's Families policy may apply to the family edition.
- **Privacy:** VN personal data law in force since 2026-01-01.
- **Copying:** anyone can sell a sticker + free app. Our edge is brand, design, Vietnamese UX and distribution.
- **Cost:** thin margin per unit (~100k VND at 249k after ~20–25% platform fees).
- **Hardware:** the user designs and sources the drop and the card.
- **iPhone first:** the App Store and TestFlight builds need Apple's Family Controls (Distribution) approval for the app and each extension, which can take weeks. Apply as soon as the Apple developer account is active.
- **Test devices:** user has an iPhone 13 on iOS 18 (meets iOS 16+). A used Android phone with NFC is needed only before the Android release.
- **Open:** prices per edition.
