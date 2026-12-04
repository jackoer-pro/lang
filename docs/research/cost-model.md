# Cost model, budget and prices

Status: **decided 2026-12-04** (grill round 3). Mid-range figures from [vn-launch-costs.md](vn-launch-costs.md). When real quotes arrive, update `cost_model.py` and re-run it.

## The 20M budget
The user invests **20,000,000 VND** in total. It is spent in three phases, and the batch is ordered only if the pre-order succeeds.

| Phase | When | What | VND |
| --- | --- | --- | --- |
| A. Online, from abroad | Dec 2026 | Apple Developer (1 year) | 2,299,000 |
| | | Trademark via VNeID (before 31/12) | 1,190,000 |
| | | `.vn` domain | 500,000 |
| | | Drop samples from 2 suppliers, shipped together to a VN address | 1,000,000 |
| B. In Vietnam, only on "go" | Jan 2027 | Hộ kinh doanh registration | 100,000 |
| | | Card test prints | 500,000 |
| | | **300 boxes** at ~36,500 each | 10,950,000 |
| C. Launch | Jan–Feb 2027 | Boosting the best videos, one micro-creator | 3,000,000 |
| | | **Total** | **19,539,000** |
| | | Buffer | ~461,000 |

The deposits (50k each) and the early buyers' balances refill the cash before a second batch.

### One box at 300 units
| Part | VND | Note |
| --- | --- | --- |
| Resin drop + NTAG213, a supplier's **standard** teardrop (no mould fee) | 22,000 | Between Alibaba's 200 and 500 tiers |
| Inbound freight, agent fee, import VAT | 3,500 | |
| Lời Bác card, PVC 0.76 mm | 6,000 | Paper (~1,000) if PVC quotes come in high |
| **Stock** kraft box + printed logo sticker | 3,000 | No die-cut plate, works at any quantity |
| Mailer and thank-you sticker | 2,000 | **Estimate** |
| **Total** | **36,500** | ~31,500 from the 500-unit batch onward |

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

## Price over 3 years
Per box: hardware, channel fees (50% website, 30% Shopee, 20% TikTok with a 15% affiliate), ~25k shipping on website orders, warranty. Each year also carries running costs (3.8M) and marketing (3M); first-year one-offs are 2.79M, plus Google Play once.

| Học price | Margin per box (300 batch) | 3-year profit, 300 / 600 / 1,200 boxes a year | Worst case: only 300 ever sell, app kept 3 years |
| --- | --- | --- | --- |
| 149,000 | 77,200 | 45.6M / 124.1M / 272.0M | 6.0M |
| 179,000 | 103,200 | 69.0M / 170.9M / 365.7M | 13.8M |
| **199,000** | **120,500** | **84.6M / 202.1M / 428.1M** | **19.0M** |
| 249,000 | 163,900 | 123.7M / 280.2M / 584.1M | 32.0M |

At **199,000**:
- **Year 1:** you get the whole 20M back after about **131 boxes**.
- **Worst case:** if sales stop for good, 179 boxes still pay for 3 years of keeping the app alive.
- **Room for mistakes:** it leaves room for the free creator boxes, vouchers and a bad batch.

At 149k a slow year leaves almost nothing.

## Decided prices
| Item | Price | Early price (depositors) |
| --- | --- | --- |
| **Hộp Lắng**: one drop, the Lời Bác card, box | **199,000** | 179,000 |
| **Bộ Nhà**: the same box + a spare drop | **249,000** | 229,000 |
| Spare drop | 79,000 | – |
| Class order (10+ boxes, for teachers) | 169,000 each, arranged on Zalo | – |
| Deposit | 50,000, refundable, counted towards the price | – |

- **No subscription.** The app is free and works with any paired drop.
- **One physical box for everyone.** Học and Nhà differ only in the app's mode and the spare drop.
