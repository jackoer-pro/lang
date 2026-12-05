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
pilotB = {'Hộ kinh doanh': 100_000, 'Card proofs': 300_000, f'{boxes} boxes': boxes*h50, 'Allowance: 50 more drops if MOQ is 100': moq_extra}
pilotC = {'Boosting the best videos': 1_000_000, 'Thank-you gifts for buyers who post (guaranteed, no draws)': 500_000}
pilot = sum(phaseA.values()) + sum(pilotB.values()) + sum(pilotC.values())
sold = boxes - gifts
avg_price = (179*k + 199*k) / 2         # depositors pay 179k, later buyers 199k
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
