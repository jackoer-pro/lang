# Expect: the pebble's ripple keeps flowing as one broad wave

Agreed 2026-12-04. The user shared a new reference picture (a pebble whose ripple opens into one wide, soft wave around "Lắng") and said: "this one look more clear of flow for me I want the image to keep flowing like keeping the flow". They also asked to delete the old 3D page (done: `6kexiZybuaQPn1fdN33WKw`).

**Answers (AskUserQuestion):**
- **Shape:** one broad soft wave. The outer ripple opens into a wide, soft swell, like a sand dune. It sweeps right, curves under "Lắng" and flows on. No thin lines, no corners. Replaces round 6's 4 raised lines (grill Q51) on the photos.
- **End:** the wave never stops on the face. It runs off the bottom edge and shows on the side, as if it wraps around the stone.
- **Light and port:** keep ours: none. The drop is a passive NFC tag. The back keeps "Lắng lại, để thấy rõ." The reference's light, USB-C port and English text are not copied.
- **Where:** all drop photos (hero, front/side/back, front, card flat lay, phone crop). The close-up, the motif file and the app drop are not part of this change.

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | Hero, front/side/back, front, card flat lay, phone crop | The outer ripple opens into one broad, soft raised wave (no thin lines, no corners) that sweeps right, curves under "Lắng" and runs off the bottom edge. "Lắng" with correct accents. "Ảnh minh họa" on each | View each image and a crop of the front | ✅ Contact sheet of all 5 and full-size crops of the hero and front: one soft swell leaves the outer ring's tip, presses out to the right rim, curls under "Lắng" and fades off the bottom-left over the rim; stone grain kept; accents correct; each photo has its "Ảnh minh họa" chip |
| 2 | The side of the pebble in the front/side/back photo | The wave continues on the side edge | View a crop of the side view | ✅ Side view crop: a soft bulge on the side wall at the height where the front swell meets the rim (y 760–1040); the old thin edge-on traces were filled |
| 3 | Any photo | No light, no port, no red, no English text | View each image | ✅ No light, port or English text on any pebble; the only red in the set is the card's agreed seal in the flat lay |
| 4 | The close-up and back photos | Unchanged | sha256 before and after | ✅ `lang-detail.jpg`, `lang-back.jpg`, `lang-card-front.jpg`: `sha256sum -c` OK against the hashes taken before the edit |
| 5 | Website at 375/720/1440, light and dark | New photos load; every check still passes (no errors, button on the first screen, labels, contrast ≥ 4.5:1, the line is one stroke that touches nothing and starts under the pebble) | `site_check2.js` | ✅ `site_check2.js`, all 5 views PASS: 0 errors, button 797/812 at 375, 4/4 images labelled, no low contrast (over the photo 7.26 and 5.54 at the darkest 1%), the line 1 `M`, 0 hits, starts under the pebble, ends in the footer |
| 6 | The site preview and canvas links | Show the new photos | Published file hashes equal the local files | ✅ Site preview v4: all 4 changed images hash-identical to `site/img`; canvas v21: all 5 changed photos hash-identical to `design/photos` |
| 7 | What must not change | Card print file, motif SVG, app boards, prices, the drop's size and supplier spec (raised UV varnish, no mould) | `git diff --stat`; `cost_model.py` | ✅ `git diff`: only the 5 photos, their 4 site copies and docs; `design/print`, `design/brand`, `site/index.html` and research unchanged; prices, 45 × 45 mm, NTAG213, 20M, "No QR, no light, no port", "no mould" unchanged; `cost_model.py` 19.539M. The print method stays raised UV with no mould; the supplier message now also asks for a 2.5D gradient print for the wave |

**Verified 2026-12-04:** 7 of 7 ✅ (one tuning round on the hero: the first swell was too faint and read as a dent).
