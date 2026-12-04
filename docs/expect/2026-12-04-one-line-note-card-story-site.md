# Expect: one connected line, a quiet card, a story website, Nhóm bạn cut

Agreed 2026-12-04. The user shared the same reference picture and asked to:
- cut Nhóm bạn from v1 and publish the site preview;
- learn from the best design work while keeping Vietnamese culture, modern and concise;
- connect the top and bottom of the drop's design instead of two separate shapes;
- replace the red seal, which looks fake;
- make the card modern, simple and profound, "not for kids": only a picture of old Vietnam, the poem and our logo.

**Answers (AskUserQuestion):**
- **Connection:** one line, top to bottom. A touch (the drop) makes a ripple, and the ripple flows down in one stroke and settles into a still line at the base. The same motif goes on the drop, card, site and app.
- **Red:** red appears once, on the card, as a seal that looks hand-pressed (uneven ink, rough edge). The drop, site and app are stone and ink only. In January the calligrapher's real seal replaces it.
- **Card:** the user's words: "modern and profound … simple, concise, have culture, only picture and quote or our logo, like the poem and picture of old Vietnam culture".
  - Picture: a water jar (lu nước) with a coconut-shell ladle (gáo dừa) under the eaves of an old village house, bamboo shadow, a still morning. Ink style, black and stone.
  - Layout: the picture fills the front with a small brush "Lắng"; the back has the 4-line poem, the credit and the one seal. The 21 circles, blanks and "Ký tên" are removed; the 21-day goal stays in the app.
- **Swirl (follow-up, from the reference picture):** the user likes the swirl in their picture. On the pebble, **4 fine raised lines (like raked sand)** spiral out of the ripple and sweep together under "Lắng" to the bottom edge, reading as one wide wave. Printed in raised UV varnish, so there is still no mould and no extra cost. No light, no port.
- **Website line (follow-up):** the user said the left-edge line "look so separate, not connect at all" and chose **one stroke through the blocks**: the stream comes out of the hero photo under the pebble, crosses under each section heading, wraps around the photos and ends as the footer line.
- **Website:** a calm story page: main photo; 3 steps (Chạm · Lắng · Mở); the alum-jar story ("Nước lắng thì trong"); what's in the box; pre-order (opens 15/12, takes no orders yet). Published as a private claude.ai link.

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | The drop photos (main photo, front/side/back, close-up, card flat lay) | The swirl: 4 fine raised lines leave the ripple and sweep together under "Lắng" to the bottom edge, one wide wave, nothing separate. No red square, no light, no port. "Lắng" with correct accents. Every photo marked "Ảnh minh họa" | View each image and compare the wordmark with our SVG | ☐ |
| 2 | Where the red appears | Red only once, on the card back, as a seal with uneven ink. None on the drop, site or app | Search card SVGs, site and boards for the red value `#A8322D` | ☐ |
| 3 | The card | Quiet and grown-up. Front: the water-jar picture and a small brush "Lắng". Back: the poem, "Chủ tịch Hồ Chí Minh · 1951", the one seal. No circles, blanks or "Ký tên". Same 54 × 85.6 mm; print file has 0 fonts, a 3 mm bleed, text at least 7 pt inside the safe area | `build.py` exit 0, pypdf, preview images | ☐ |
| 4 | Card photo | One realistic photo of the new card, made from the real print artwork, marked "Ảnh minh họa" | View the image | ☐ |
| 5 | Website at 375 and 1440 wide | Main photo, 3 steps, the story, what's in the box, pre-order. No console errors, no sideways scroll, the button on the first screen, every AI photo labelled, body text contrast at least 4.5:1 | Playwright checks and screenshots | ☐ |
| 6 | Published preview | A private claude.ai link opens the same page. It takes no orders and says so | Publish, then read the link back | ☐ |
| 7 | Nhóm bạn | Cut from v1 in the PRD, launch steps, the plan's decision log and the canvas. No server in v1 | Search docs for "Nhóm bạn"; `cost_model.py` | ☐ |
| 8 | App screens | The new line and no red seal; still 4 tabs, contrast at least 4.5:1, nothing cut off or wrapped | `verify_boards.js` | ☐ |
| 9 | What must not change | Name, prices, the drop's size and supplier spec, 4 tabs, the 20M budget, the Lời Bác text and credit | Docs diff and `cost_model.py` | ☐ |
| 10 | The site's line at 375, 720 and 1440 wide | One unbroken stroke: it leaves the hero photo under the pebble, crosses the page under each section heading, wraps the story picture and the box photos, and ends as the footer line. It never runs over text, buttons or photos | Playwright: the path has a single start (`M`); points sampled every 4 px stay outside every text and photo box; screenshots | ☐ |
