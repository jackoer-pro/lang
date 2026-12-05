# Lắng cost model (VND, mid estimates): the 20M plan and 3-year profit by price. See cost-model.md. Run: python3 cost_model.py
k=1000; M=1_000_000
# --- 20M plan ---
phaseA = {'Apple Developer':2_299_000,'Trademark VNeID':1_190_000,'.vn domain':500_000,'Samples, 2 suppliers + shipping':1_000_000}
# card = PVC 6k + NTAG213 inlay ~4k (the spare key, Q55): an estimate until print-shop quotes arrive
unit300 = dict(drop=22*k, inbound=3.5*k, card=10*k, box_stock_plus_sticker=3*k, mailer=2*k)
h300 = sum(unit300.values()); h500 = 35.5*k
phaseB = {'Hộ kinh doanh':100_000,'Card proofs':500_000,'300 boxes':300*h300}
phaseC = {'Marketing (boosts + 1 creator)':1_800_000}   # was 3.0M; 1.2M moved to the card chips (Q55)
for n,p in (('A',phaseA),('B',phaseB),('C',phaseC)): print(n, sum(p.values())/M)
tot = sum(phaseA.values())+sum(phaseB.values())+sum(phaseC.values()); print('total', tot/M, 'reserve', (20*M-tot)/M, 'h300', h300)
# --- per-box contribution ---
ship=25*k; warranty=1.5*k
def contrib(P,h, mix=(0.5,0.3,0.2)):
  d=P-h-ship; s=P-0.21*P-3*k-h; t=P-0.35*P-3*k-h
  return mix[0]*d+mix[1]*s+mix[2]*t - warranty
running = 2_299_000+500_000+1_000_000   # Apple + domain + EAS buffer, per year
oneoff = 1_190_000+1_000_000+500_000+100_000
mkt = 3*M
print('running/yr', running/M, 'oneoff', oneoff/M)
print('3-yr software reserve per box if only 300 sold:', round(3*running/300/k,1),'k')
for P in (149,179,199):
  P*=k; row=[]
  for vol in (300,600,1200):
    prof=0
    for y in range(3):
      h = h300 if (vol==300 or y==0) and vol<=300 else h500
      prof += vol*contrib(P,h) - running - mkt
    prof -= oneoff + (650_000)  # Google Play once
    row.append(round(prof/M,1))
  # worst case: 300 sold in year 1, nothing after, app kept 3 yrs, mkt only yr1
  worst = 300*contrib(P,h300) - 3*running - mkt - oneoff
  print(f'{P/k:.0f}k  per-box contrib(300 batch) {contrib(P,h300)/k:.1f}k  3yr profit slow/steady/good {row}  worst-case {worst/M:.1f}M')
