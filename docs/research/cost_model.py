# Lắng cost model (VND, mid estimates). See cost-model.md. Run: python3 cost_model.py
k = 1000
batches = {
  200: dict(drop=26*k, inbound=4*k, card=7*k, box=5.5*k, mailer=2*k),
  500: dict(drop=18*k, inbound=3*k, card=5*k, box=3.5*k, mailer=2*k),
}
extra_drop = {200: 30*k, 500: 21*k}   # drop + its inbound share
fixed = {
  'Apple Developer (1 yr)': 2_299_000,
  'Trademark via VNeID': 1_190_000,
  'Hộ kinh doanh': 100_000,
  '.vn domain (yr 1)': 500_000,
  'Drop mould + samples + express': 4_000_000,
  'Box die-cut plate': 500_000,
  'Card proofs (paper + PVC)': 1_000_000,
  'EAS Starter, 1 month spare': 500_000,
}
F = sum(fixed.values())
print('fixed', F)
for n,b in batches.items():
  c = sum(b.values()); print(n, 'COGS Hoc', c, 'Nha(2 drops)', c+extra_drop[n])
ship_direct = 25*k
def contrib(P, cogs):
  d = P - cogs - ship_direct
  s = P - 0.21*P - 3*k - cogs
  t = P - 0.35*P - 3*k - cogs
  return d, s, t, 0.5*d + 0.3*s + 0.2*t
for n in (200, 500):
  cogs = sum(batches[n].values())
  for P in (149*k, 179*k, 199*k, 249*k):
    d,s,t,bl = contrib(P, cogs)
    print(f'batch {n} P {P/k:.0f}k  direct {d/k:.1f} shopee {s/k:.1f} tiktok+aff {t/k:.1f} blend {bl/k:.1f}', end='')
    for M in (3e6, 10e6):
      print(f' | BE(M={M/1e6:.0f}M) {((F+M)/bl):.0f}u', end='')
    print()
for n,M in ((200,3e6),(500,10e6)):
  cogs = sum(batches[n].values())
  inv = n*cogs
  print(f'scenario {n} units, mkt {M/1e6:.0f}M: cash out = fixed {F/1e6:.2f}M + stock {inv/1e6:.2f}M + mkt {M/1e6:.0f}M = {(F+inv+M)/1e6:.2f}M')
  bl = contrib(199*k, cogs)[3]
  sold = n - (20 if n==200 else 30)  # seeding units given away
  print(f'   sell-through at 199k ({sold} sold): profit {(sold*bl - F - M - (n-sold)*cogs)/1e6:.1f}M')
# Nhà at 249k with 2 drops, spare at 79k
for n in (200,500):
  cogs = sum(batches[n].values())+extra_drop[n]
  print('Nha 249k', n, [round(x/k,1) for x in contrib(249*k, cogs)])
  print('Spare 79k', n, round((79*k - extra_drop[n] - ship_direct)/k,1), 'direct')
