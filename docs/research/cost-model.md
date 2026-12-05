# Cost model, budget and prices

Status: **decided 2026-12-04** (grill round 3); card chip added 2026-12-05 (Q55); **pilot of ~50 boxes, 2026-12-05 (Q57)**. Mid-range figures from [vn-launch-costs.md](vn-launch-costs.md). When real quotes arrive, update `cost_model.py` and re-run it.

## The pilot: about 50 boxes (grill Q57)
The user's plan: make **about 50 boxes**, sell them, ask buyers to post and give feedback, improve, then decide batch 2. The 20M stays the ceiling; the pilot spends about **12.6M** and keeps **about 7.4M for batch 2** (2026-12-05: the calligraphy and posting the gift boxes were missing; added). The boxes are ordered only on "go".

| Phase | When | What | VND |
| --- | --- | --- | --- |
| A. Online, from abroad | Dec 2026 | Apple Developer (1 year) | 2,299,000 |
| | | Trademark via VNeID (before 31/12) | 1,190,000 |
| | | `.vn` domain | 500,000 |
| | | Drop and card samples from 2 suppliers, shipped together to a VN address | 1,000,000 |
| B. In Vietnam, only on "go" | Jan 2027 | Hộ kinh doanh registration | 100,000 |
| | | Card test prints | 300,000 |
| | | **50 boxes** at ~66,000 each (5 go to creators and teachers) | 3,300,000 |
| | | Allowance: 50 more drops if the supplier's minimum is 100 (kept for batch 2 and replacements) | 1,750,000 |
| | | Calligraphy by an ông đồ, with a signed note to use it as our logo (launch-plan; it had no line here until 2026-12-05) | 500,000 |
| C. Launch | Jan–Feb 2027 | Boosting the best videos | 1,000,000 |
| | | Posting the 5 gift boxes to creators and teachers | 125,000 |
| | | Thank-you gifts for buyers who post a video or review (guaranteed, never a draw) | 500,000 |
| | | **Total** | **12,564,000** |
| | | Kept for batch 2 | ~7,436,000 |

On top of this, each website order costs ~26,500 (shipping ~25,000 and the warranty ~1,500). It is paid from the buyer's money, so it is counted in "what the pilot brings back".

### One box at 50 units (estimates, quotes needed)
Small orders cost more per box. Every line is a guess until the quotes arrive in December.

| Part | VND | Note |
| --- | --- | --- |
| Drop: a supplier's stock NFC tag with our raised UV print | 35,000 | Many suppliers want 100 or more for a custom print; hence the allowance above |
| Inbound freight, agent fee, import VAT | 6,000 | One small air parcel shared by 50 |
| Lời Bác card, PVC with an NTAG213 inlay (the spare key) | 20,000 | A VN print shop's set-up cost spread over 50 cards |
| Stock kraft box + printed logo sticker | 3,000 | |
| Mailer and thank-you sticker | 2,000 | |
| **Total** | **66,000** | About 40,500 at 300 units |

### What the pilot brings back
- If 45 boxes sell (5 are gifts), 20 at 199k and 25 at 249k, after ~25k shipping and the warranty: **~9.0M back**.
- **Net after the pilot: about −3.6M** at the decided 249k / 199k (−5.2M at the old 199k / 179k), with 50 spare drops in stock (if the minimum was 100), a year of Apple paid and the trademark filed. The pilot buys feedback, videos and proof, not profit.
- **Worst case:** only the pilot ever sells and the app is kept working for 3 years: about **−12.2M** (two more years of Apple, domain and builds).

### If batch 2 is 300 boxes: one box
| Part | VND | Note |
| --- | --- | --- |
| Resin drop + NTAG213, a supplier's **standard** teardrop (no mould fee) | 22,000 | Between Alibaba's 200 and 500 tiers |
| Inbound freight, agent fee, import VAT | 3,500 | |
| Lời Bác card, PVC 0.76 mm **with an NTAG213 inlay** (the spare key) | 10,000 | **Estimate, quote needed**: ~6,000 for the printed card + ~4,000 for the chip. Not paper: a key in a wallet must last |
| **Stock** kraft box + printed logo sticker | 3,000 | No die-cut plate, works at any quantity |
| Mailer and thank-you sticker | 2,000 | **Estimate** |
| **Total** | **40,500** | ~35,500 from the 500-unit batch onward |

## Keeping the app alive (yearly)
| Item | VND / year |
| --- | --- |
| Apple Developer | 2,299,000 |
| Domain renewal | ~500,000 |
| EAS paid builds in busy months (buffer) | ~1,000,000 |
| **Total** | **~3,800,000** |

- Once, when Android comes: Google Play $25 (~650,000).
- **Work:** at least one update a year, when Apple releases a new iOS each September and the Screen Time APIs change. That's your time with Claude, not cash.
- **Promise:** keep Lắng working for **at least 3 years after the last box is sold.** If only the first 300 boxes ever sell, that costs ~38,000 per box (3 × 3.8M ÷ 300). At 600 boxes a year it falls to ~6,000.
- **Warranty:** a faulty drop is replaced free for 1 year. At an assumed 3% failure rate that's ~1,500 per box.

## Price over 3 years, if 300-box batches follow the pilot
Per box: hardware, channel fees (50% website, 30% Shopee, 20% TikTok with a 15% affiliate), ~25k shipping on website orders, warranty. Each year also carries running costs (3.8M) and marketing (3M); first-year one-offs are 2.79M, plus Google Play once.

| Box price | Margin per box (300 batch) | 3-year profit, 300 / 600 / 1,200 boxes a year |
| --- | --- | --- |
| 149,000 | 73,200 | 42.0M / 116.9M / 257.6M |
| 179,000 | 99,200 | 65.4M / 163.7M / 351.3M |
| **199,000** | **116,500** | **81.0M / 194.9M / 413.7M** |

At **199,000**:
- **After the pilot** (net about −4.6M), each batch-2 box adds ~116,500, so about **40 boxes of batch 2** cover the pilot.
- **Worst case** (only the pilot ever sells): see the pilot section, about −12.2M over 3 years.
- **Room for mistakes:** it leaves room for the free creator boxes, vouchers and a bad batch.

At 149k a slow year leaves almost nothing.

## Decided prices
Decided 2026-12-05 (grill Q63): **249,000, early 199,000**. Before that: 199,000, early 179,000, class 169,000.

| Item | Price | Early price (depositors) |
| --- | --- | --- |
| **Hộp Lắng**: one drop, the Lời Bác card (with a chip, the spare key), box | **249,000** | 199,000 |
| Class order (10+ boxes, for teachers) | 199,000 each, arranged on Zalo | – |
| Deposit | 50,000, refundable, counted towards the price | – |

- **No subscription.** The app is free and works with the Lắng keys in the box.
- **One box for everyone.** Tôi and Nhà differ only in the app's mode; Bộ Nhà was removed at the Phase 3 gate (Q55).
- **No spare drop for sale.** Each box has two keys (drop and card). Losing both means buying a new box (Q58).

## Price options and what to sell (decided 2026-12-05: 249k, early 199k)
The user asked whether 199k is right for the drop and the card together, or 249k, 279k, and whether to sell the drop alone or the card too. From `cost_model.py`; every unit cost is still an estimate until the December quotes.

### Where one box's money goes (pilot, website order)
| | 199k | **249k** | 279k |
| --- | --- | --- | --- |
| Drop (stock NFC tag, raised UV print) | 35,000 | 35,000 | 35,000 |
| Freight from China, agent, import VAT | 6,000 | 6,000 | 6,000 |
| Lời Bác card with chip | 20,000 | 20,000 | 20,000 |
| Kraft box, label sticker, mailer | 5,000 | 5,000 | 5,000 |
| Shipping to the buyer (we pay) | 25,000 | 25,000 | 25,000 |
| Warranty (3% replaced) | 1,500 | 1,500 | 1,500 |
| **Left for marketing, the app's yearly costs and you** | **106,500** | **156,500** | **186,500** |

### The three prices
Depositors get the early price; 20 depositors and 25 later buyers are assumed.

| List (early) | Pilot revenue, 45 sold | Pilot net, 45 sold | Pilot net, 30 sold | Batch-2 margin per box | Batch-2 boxes to repay the pilot | Buyers you can lose vs 199k and still earn the same |
| --- | --- | --- | --- | --- | --- | --- |
| 199k (179k) | 8.55M | −5.20M | −7.79M | 116,500 | 45 | – |
| **249k (199k)** | 10.21M | −3.55M | −6.89M | 159,900 | 22 | **27%** |
| 279k (229k) | 11.55M | −2.20M | −5.99M | 185,900 | 12 | 37% |

- **The rule:** a higher price wins unless it loses more buyers than the last column.
- **The anchors:** Brick costs $59 (~1.5M VND); timed phone-lock boxes on Shopee cost ~100k–1M; VN parental-control apps are ~20k a month.
- **Paid ads don't pay at these prices.** A Meta ad costs 115k–690k per purchase in VN, so at 199k almost every ad sale loses money. Sales must come from videos, creators paid on commission, teachers and word of mouth. At 249k there is room to pay creators 15–20%.
- **Prices are easy to lower and hard to raise.** Nobody has paid yet, so this is the cheapest moment to choose.

### Box, drop alone, or card alone
| What | Cost at 50 / 300 | Example price | Margin on the website at 50 / 300 | Shipping as a share of the price |
| --- | --- | --- | --- | --- |
| **Box: drop + card** | 66,000 / 40,500 | 249,000 | 156,500 / 182,000 | 10% |
| Drop only | 46,000 / 30,500 | 179,000 | 106,500 / 122,000 | 14% |
| Card only | 24,000 / 14,000 | 149,000 | 98,500 / 108,500 | 17% |

- **Shipping costs the same for a card as for a box** (GHN charges by the parcel up to 500 g), so cheap items lose a bigger share to it.
- **The drop is the product people see:** the photos, the gift, the thing on the desk. It is also harder to copy than a card that looks like any NFC card.
- **The card's convenience works both ways.** In a wallet it starts a block anywhere, but it also ends one anywhere, which weakens the whole idea. As the spare key kept in a drawer, it protects the buyer.
- **A card-only product is tempting on margin** (cheap, light, a lower price for students), but in a 50-box pilot a second product halves each test.
