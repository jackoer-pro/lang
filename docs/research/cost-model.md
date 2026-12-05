# Cost model, budget and prices

Status: **decided 2026-12-04** (grill round 3); card chip added 2026-12-05 (Q55); **pilot of ~50 boxes, 2026-12-05 (Q57)**. Mid-range figures from [vn-launch-costs.md](vn-launch-costs.md). When real quotes arrive, update `cost_model.py` and re-run it.

## The pilot: about 50 boxes (grill Q57)
The user's plan: make **about 50 boxes**, sell them, ask buyers to post and give feedback, improve, then decide batch 2. The 20M stays the ceiling; the pilot spends about **11.9M** and keeps **about 8M for batch 2**. The boxes are ordered only on "go".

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
| C. Launch | Jan–Feb 2027 | Boosting the best videos | 1,000,000 |
| | | Thank-you gifts for buyers who post a video or review (guaranteed, never a draw) | 500,000 |
| | | **Total** | **11,939,000** |
| | | Kept for batch 2 | ~8,061,000 |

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
- If 45 boxes sell (5 are gifts) at 179k–199k, after ~25k shipping and the warranty: **~7.3M back**.
- **Net after the pilot: about −4.6M**, with 50 spare drops in stock (if the minimum was 100), a year of Apple paid and the trademark filed. The pilot buys feedback, videos and proof, not profit.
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
| Item | Price | Early price (depositors) |
| --- | --- | --- |
| **Hộp Lắng**: one drop, the Lời Bác card (with a chip, the spare key), box | **199,000** | 179,000 |
| Class order (10+ boxes, for teachers) | 169,000 each, arranged on Zalo | – |
| Deposit | 50,000, refundable, counted towards the price | – |

- **No subscription.** The app is free and works with the Lắng keys in the box.
- **One box for everyone.** Tôi and Nhà differ only in the app's mode; Bộ Nhà was removed at the Phase 3 gate (Q55).
- **No spare drop for sale.** Each box has two keys (drop and card). Losing both means buying a new box (Q58).
