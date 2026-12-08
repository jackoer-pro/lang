# The whole picture: only what's needed to go live

Written 2026-12-05 for the owner. One page. The detail and sources are in [launch-steps](launch-steps.md), [launch-plan](launch-plan.md) and the [cost model](research/cost-model.md); this file only says **what, who, when** and **must do / can wait**.

**Live means:** the app is on the App Store (~02-10), the site takes pre-orders and money, and 50 boxes reach buyers at the end of February.

| Track | December (you're abroad) | January (you're in VN) | February |
| --- | --- | --- | --- |
| **1. App** | Apple account, iPhone test, building starts | Building, then TestFlight | App Store ~02-10 |
| **2. Order → money → delivery** | Business registered, site up, deposits open | Deposits keep coming | Collect the rest, pack, ship by GHN |
| **3. Product and suppliers** | Samples ordered | Meet, test, negotiate, order 50 | Read-test and pack |
| **4. Legal** | Registration, e-commerce notification, trademark | Box label | Revenue report by 31/01 |

## 1. The app
| When | What | Who | Must? |
| --- | --- | --- | --- |
| **12-07** | Apple Developer account (2,299,000). Same day: the 4 bundle IDs and the 4 **Family Controls (Distribution)** requests. Apple's approval is the slowest thing in the whole plan | You, with my steps | **Must** |
| 12-06 → 12-07 | The app skeleton: every screen as a page, the tab bar, the design tokens | Me | **Must** |
| 12-07 → 12-14 | iPhone test: a coin unlocks, a block holds, schedules start on time. If this fails, we stop or switch library | You install; I build | **Must** |
| 12-15 → 01-24 | Build the screens in order: setup, block, schedules, emergency, progress, settings and Nhà | Me; you test on the iPhone | **Must** |
| 01-25 → 01-31 | TestFlight with 10–20 friends' iPhones | You invite | **Must** |
| ~02-01 → 02-10 | Submit to App Review, then release | You press the buttons | **Must** |

## 2. Order → money → delivery
No server, no shop software. A static site, a Google Form, your bank app and GHN.

1. **The buyer opens the site** (`.vn` domain ~500,000, hosting free on Cloudflare).
2. **Fills the Google Form:** name, phone, address, ticks "Tôi đồng ý" for the terms and the privacy notice. Google emails them a copy (that is the legal "confirmation").
3. **Pays a 50,000 deposit by VietQR** into the one bank account kept only for Lắng. Free to receive.
4. **You tick "Đã cọc" in the Sheet** when the money shows in the bank app (2 minutes a day). payOS can do this automatically later; not needed for 50 boxes.
5. **In February, collect the rest.** Depositors pay 149,000 more (199,000 total); later buyers pay 249,000. Two ways: a second VietQR transfer before shipping, or **GHN collects it in cash at the door** (COD: free, 5,500 per payout to your bank).
6. **Ship by GHN.** ~25,000 a parcel, **paid by us**, so the buyer sees free shipping. You book on the GHN app; the driver picks up from the family address.
7. **Refunds** by bank transfer within 7 days of asking, any time before delivery. A faulty drop is replaced free for 1 year.

## 3. Product and suppliers
**The box is one drop**, a kraft box and the label sticker (the card is gone, as you asked on 12-05; whether a printed poem stays inside is your A/B answer). Cost per box at 50: about **46,000**.

| When | What | Who |
| --- | --- | --- |
| By 12-20 | Message 3–5 sellers on Alibaba or 1688; order samples from the best 2, sent to the family address (~1,000,000) | You |
| By 12-20 | Ask 2–3 VN print shops on Zalo: kraft boxes, label stickers (quotes only) | You |
| January | Test the samples on several iPhones: 19 of 20 taps must read in 2 seconds, with and without a case | You |
| January | **Negotiate and order** (checklist below), by **01-12** so it arrives before the factories close for Tết (6 Feb) | You |
| Before 01-28 | Print the box stickers | You |
| February | Read every drop once (the read test) and send me the chip IDs. I add them to the app's key list and ship that update **before the first box goes out** | You read; I update |

**Negotiation checklist** (ask every supplier the same, write the answers down):
- Price for **50, 100 and 300**, and the minimum order. If the minimum is 100, the extra 50 is batch 2.
- One sample photographed **next to a ruler**, and a photo of the raised print.
- Lead time, and the **last order date before Tết**.
- A label on the outer bag (name, "Made in China", factory name and address): customs needs it.
- An invoice in the business's name; ship through a "chính ngạch" agent; keep the customs papers.
- Spares: ask for 2–3 extra in the order (some chips fail), or a free replacement for dead ones.
- Payment: 30% now, 70% after you see a photo of the finished batch.

## 4. Legal: the minimum
| What | When | Cost | Must? |
| --- | --- | --- | --- |
| **Business registration** with line 4791 (online selling). Either your family's hộ kinh doanh adds the line (the chủ hộ signs; its revenue and yours count together toward the 1 billion tax line), or you register your own. I need the family details to say which | **12-07** | ≤ 100,000 | **Must**, before taking money |
| **E-commerce notification** for the site (MOIT, online, no fee, ~3 working days). Deposits open only after it's confirmed; until then the site takes "Báo tôi" sign-ups | **12-10** | 0 | **Must**, before taking money |
| Terms and privacy text inside the form (I write them; the 12 items the law lists) | 12-10 | 0 | **Must** |
| The box label sticker (name, maker, importer, "Xuất xứ: Trung Quốc", specs, warning) | ~01-20 | in the sticker | **Must**, before shipping |
| Yearly revenue report on eTax Mobile (no tax under 1 billion, but the report is due) | **31/01/2027** | 0 | **Must** |
| **Trademark** "Lắng", word only, class 9 | Best by 12-14, at the latest 12-31 | 1,190,000 | **Should**: see below |

### The trademark, in short
- **You don't need it to go live.** Selling, the site and the App Store all work without it.
- **But Vietnam is first-to-file:** whoever files "Lắng" first owns it, even if you used it first. If a copy seller files it after seeing your posts, they could make you rename.
- **So do it once and forget it:** about 30 minutes on VNeID, in your own name, 1,190,000. File the **word only** now; the brush logo can be filed later when it's final.
- **Best before the first videos go out (12-14)**, at the latest 12-31. If VNeID won't work from abroad, do it in your first week in VN (~150–270k more, through an agent).

## Not now (kept out to stay small)
Shopee and TikTok Shop (batch 2) · payOS auto-confirm · Android · Nhóm bạn · paid ads beyond boosting the best buyer videos · a company (a hộ kinh doanh is enough at this size).

## What I need from you
1. **Family business:** who is the chủ hộ, roughly last year's revenue, and its current business lines. Then I tell you "use the family one" or "register your own".
2. ~~**The card:** A or B~~ Decided 2026-12-08: **A**, the drop plus a printed poem slip (grill Q66).
3. **12-07:** the Apple account. Everything in track 1 waits on it.
