# Lắng cost model (VND, mid estimates): the ~50-box pilot, then 3-year profit by price if 300-box batches follow.
# See cost-model.md. Run: python3 cost_model.py
k = 1000; M = 1_000_000
ship = 25*k; warranty = 1.5*k          # we pay ~25k shipping per website order; 1-year free replacement at ~3% failures

# --- Fixed, online in December (the same for any batch size) ---
phaseA = {'Apple Developer': 2_299_000, 'Trademark VNeID': 1_190_000, '.vn domain': 500_000, 'Samples, 2 suppliers + shipping': 1_000_000}

# --- Pilot: ~50 boxes (grill Q57). Small orders cost more per box; every unit cost is an estimate until quotes arrive ---
unit50 = dict(drop=35*k, inbound=6*k, card_with_chip=20*k, box_stock_plus_sticker=3*k, mailer=2*k)
h50 = sum(unit50.values())
boxes, gifts = 50, 5                    # 5 boxes go to creators and teachers for videos and feedback
moq_extra = 50*unit50['drop']           # if the drop supplier's minimum is 100: 50 more drops, kept for batch 2 and replacements
pilotB = {'Hộ kinh doanh': 100_000, 'Card proofs': 300_000, f'{boxes} boxes': boxes*h50, 'Allowance: 50 more drops if MOQ is 100': moq_extra,
          'Calligraphy by an ông đồ (added 2026-12-05)': 500_000}
pilotC = {'Boosting the best videos': 1_000_000, 'Thank-you gifts for buyers who post (guaranteed, no draws)': 500_000,
          'Posting the 5 gift boxes (added 2026-12-05)': gifts*ship}
pilot = sum(phaseA.values()) + sum(pilotB.values()) + sum(pilotC.values())
sold = boxes - gifts
avg_price = (20*199*k + 25*249*k) / 45   # decided 2026-12-05: 20 depositors pay 199k, 25 later buyers 249k
cash_back = sold * (avg_price - ship - warranty)
print('A', sum(phaseA.values())/M, 'B', sum(pilotB.values())/M, 'C', sum(pilotC.values())/M)
print('pilot total', round(pilot/M, 3), 'kept for batch 2', round((20*M - pilot)/M, 3), 'h50', h50)
print('pilot cash back if', sold, 'sell', round(cash_back/M, 2), 'net after pilot', round((cash_back - pilot)/M, 2))

# --- If batch 2 onward is 300 boxes (card with chip, grill Q55) ---
unit300 = dict(drop=22*k, inbound=3.5*k, card=10*k, box_stock_plus_sticker=3*k, mailer=2*k)
h300 = sum(unit300.values()); h500 = 35.5*k
def contrib(P, h, mix=(0.5, 0.3, 0.2)):  # website / Shopee (21% + 3k) / TikTok with affiliate (35% + 3k)
    d = P - h - ship; s = P - 0.21*P - 3*k - h; t = P - 0.35*P - 3*k - h
    return mix[0]*d + mix[1]*s + mix[2]*t - warranty
running = 2_299_000 + 500_000 + 1_000_000   # Apple + domain + EAS buffer, per year
oneoff = 1_190_000 + 1_000_000 + 500_000 + 100_000
mkt = 3*M
print('h300', h300, 'running/yr', running/M, 'oneoff', oneoff/M)
for P in (149, 179, 199):
    P *= k; row = []
    for vol in (300, 600, 1200):
        prof = 0
        for y in range(3):
            h = h300 if (vol == 300 or y == 0) and vol <= 300 else h500
            prof += vol*contrib(P, h) - running - mkt
        prof -= oneoff + 650_000            # Google Play once
        row.append(round(prof/M, 1))
    print(f'{P/k:.0f}k  per-box contrib(300 batch) {contrib(P, h300)/k:.1f}k  3yr profit slow/steady/good {row}')
# Worst case: only the pilot ever sells, and the app is kept working for 3 years
worst = cash_back - pilot - 2*running
print('worst case (pilot only, app kept 3 years)', round(worst/M, 1), 'M')

# --- Price options and what to sell (2026-12-05, not decided: the user asked 199 vs 249 vs 279, and drop vs card) ---
print('\n=== Price options ===')
per_order = ship + warranty                           # what each website order costs us on top of the box
pilot_all = pilot                                     # everything paid before and around the pilot, except per-order costs
print('pilot cash out before per-order costs', round(pilot_all/M, 3), 'kept for batch 2', round((20*M - pilot_all)/M, 3))
def pilot_net(list_p, early_p, sold=45, early=20):
    early = min(early, sold)
    revenue = early*early_p + (sold - early)*list_p
    return revenue, revenue - sold*per_order - pilot_all
def batch2(P, h=h300):
    return contrib(P, h)
for list_p, early_p in ((199*k, 179*k), (249*k, 199*k), (279*k, 229*k)):
    web = list_p - h50 - per_order
    rev45, net45 = pilot_net(list_p, early_p)
    rev30, net30 = pilot_net(list_p, early_p, sold=30)
    c2 = batch2(list_p)
    payback = -net45 / c2 if net45 < 0 else 0
    print(f'{list_p/k:.0f}k (early {early_p/k:.0f}k): pilot box on the website {web/k:.1f}k | '
          f'45 sold: revenue {rev45/M:.2f}M net {net45/M:.2f}M | 30 sold: net {net30/M:.2f}M | '
          f'batch-2 margin {c2/k:.1f}k, boxes to repay the pilot {payback:.0f}')
    row = []
    for vol in (300, 600, 1200):
        prof = sum(vol*contrib(list_p, h300 if vol <= 300 else h500) - running - mkt for _ in range(3)) - oneoff - 650_000
        row.append(round(prof/M, 1))
    print('   3-year profit at 300 / 600 / 1,200 boxes a year:', row)

print('\n=== What to sell: the box, the drop alone, or the card alone (pilot 50 units, then 300) ===')
variants = {
    'Box: drop + card': (h50, h300),
    'Drop only': (h50 - unit50['card_with_chip'], h300 - unit300['card']),
    'Card only (sleeve + mailer)': (unit50['card_with_chip'] + 2*k + 2*k, unit300['card'] + 2*k + 2*k),
}
for name, (c50, c300) in variants.items():
    for P in ((249*k, 199*k) if name.startswith('Box') else (179*k, 149*k) if name.startswith('Drop') else (149*k, 129*k)):
        print(f'{name:28s} cost {c50/k:.0f}k at 50, {c300/k:.1f}k at 300 | price {P/k:.0f}k: website margin {(P-c50-per_order)/k:.1f}k at 50, {(P-c300-per_order)/k:.1f}k at 300; shipping is {ship/P:.0%} of the price')
