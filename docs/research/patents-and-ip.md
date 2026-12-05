# Patents and IP check (2026-12-03)

Not legal advice. Sources are web search summaries; the full patent texts could not be opened from this session (patent sites are blocked by the session's network policy).

## Brick LLC's US patents
| Number | Title | Filed | Granted | What the claims cover (from fragments) |
| --- | --- | --- | --- | --- |
| US 12,317,086 B1 | Electronic device program blocker | 2024-09-13 | 2025-05-27 | A blocker device emits an active or passive signal. The phone receives the signal data, **authenticates it with a security tag**, and switches to another configuration (apps blocked). Dependent claims: the signal is NFC data; a magnet on the body; a **second blocker device** paired to the first; memory storing configuration data. |
| US 12,393,668 B1 | Portable temporary electronic device unlocking device | 2024-12-26 (CIP of 18/884,663) | 2025-08-19 | A standalone device whose signal module **stores temporary unlock data** (security tag + temporary settings: which apps, how long, how often) and sends it to a nearby phone, which authenticates it. Keychain form factor. |
| US 2026/0082231 A1 | Electronic device program blocker | — | Pending (published 2026) | Continuation. Claims can still change. |

Inventors: Thomas John Killian Driver, Zachary Mario Nasgowitz (+ Steve Dinelli on '668). Assignee: Brick LLC, Colgate, Wisconsin.

Sources: [USPTO Gazette, US 12,393,668](https://patentsgazette.uspto.gov/week33/OG/html/1537-3/US12393668-20250819.html), [USPTO PDF 12,317,086](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12317086), [USPTO PDF 12,393,668](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12393668), [PatentBear](https://www.patentbear.com/patents/US12317086B1), [Justia class 726/20](https://patents.justia.com/patents-by-us-classification/726/20).

Enforcement: Brick reportedly sent Norma a patent threat in Aug 2025 ([X post](https://x.com/driceroland/status/1958088081069785185), unverified). Norma's site is still live in 2026 ([nor.ma](https://nor.ma/)).

## Why Bloom, Norma, Unpluq, Foqos still sell
1. A patent covers its exact claims, not the idea. Products built differently can fall outside them.
2. Prior art older than Brick's Sept 2024 filing limits how broad the claims can be: Unpluq Key (2020), Unpluq NFC Tag (2022, [Yanko Design](https://www.yankodesign.com/2022/06/05/browsing-tiktok-while-working-this-nfc-tag-lets-you-block-distracting-apps-and-notifications/amp/)), US 8,526,880 (phone enters locked mode on NFC tag, [Google Patents](https://patents.google.com/patent/US8526880)), WO2015026389A2 (NFC tag restricts device functions, [Google Patents](https://patents.google.com/patent/WO2015026389A2/en?oq=PCT%2FUS2013%2F078004)).
3. Unpluq also calls its tag "patented" ([App Store](https://apps.apple.com/us/app/-/id1673743726)). Several patents sit side by side, each on a narrow detail.
4. Suing is very expensive; small companies send letters, not lawsuits.
5. Patents are territorial. A US patent does not apply in Vietnam.

## Vietnam
- No Brick filing in VN found. Could not search WIPO PATENTSCOPE from here (blocked).
- If Brick filed a PCT application claiming the Sept 2024 date, its VN national-phase deadline is **31 months from priority ≈ April 2027**, with no extension ([RWS](https://www.rws.com/intellectual-property-services/patents/agent-network/countries/vietnam), [IP Coster](https://www.ip-coster.com/IPGuides/pct-vietnam)). Re-check PATENTSCOPE and IP Vietnam after May 2027.
- Even if filed, a VN patent takes years to grant and must survive the same prior art.

## Our design rules (cheap insurance for a later US entry)
- The key holds only its factory chip ID. No settings and nothing written on it. *(Phase 3 gate, Q54: the app now pairs only chip IDs on Lắng's list. Nothing is stored on the key, but checking the ID against a list is closer to the "authenticates … with a security tag" wording in US 12,317,086. Ask the US attorney about it before any US sale; the US patent doesn't apply in Vietnam.)*
- All block rules live in the app.
- No second paired device, and no device that carries temporary unlock settings.
- Before any US/AU sale: freedom-to-operate opinion from a US patent attorney (rough $2k–10k).

## Trademarks
- Don't use "Brick", "Gạch" (its translation), its shape, colours or app screens.
- File our own mark in class 9 (software, NFC tags), optionally 42. Free via VNeID until 2026-12-31 ([Thư viện Pháp luật](https://thuvienphapluat.vn/ma-so-thue/phap-luat-thue/le-phi-dang-ky-nhan-hieu-nam-2026-la-bao-nhieu-21780-223461.html)).
- Search the name first in IP Vietnam's database (WIPO Publish).

## Promotions (challenge gifts)
- Guaranteed rewards are simpler than lucky draws. Prize draws must be registered with the provincial Department of Industry and Trade before they run (Decree 81/2018, amended by 128/2024 and 239/2026: check the current text) ([EY](https://www.ey.com/content/dam/ey-unified-site/ey-com/vi-vn/technical/tax/documents/tax-update-january-2025-decree-amending-decree-vn-24-jan-2025.pdf), [KPMG](https://kpmg.com/vn/vi/insights/2026/07/decree-239-on-sales-promotion.html)).
