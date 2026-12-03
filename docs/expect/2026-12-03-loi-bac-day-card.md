# Expect: "Lời Bác dạy" card on the Lắng design board

**Request (user's words):** "VN concept … not only Học but how about lời Bác Hồ dạy học, làm, phát triển. Product that embraces the culture will win. Don't follow cutting-edge design; good design and good value for people."

**Agreed answers (2026-12-03):**
- Quote: *"Không có việc gì khó / Chỉ sợ lòng không bền / Đào núi và lấp biển / Quyết chí ắt làm nên."*: Chủ tịch Hồ Chí Minh, given to youth volunteer unit 312, Bắc Kạn, 28/3/1951 ([Nhân Dân](https://nhandan.vn/ra-mat-mo-hinh-so-hoa-khu-di-tich-lich-su-thanh-nien-xung-phong-na-tu-post719310.html), [SGGP](https://www.sggp.org.vn/nhan-ky-niem-60-nam-bai-tho-cua-bac-ho-tang-tnxp-2831951-2832011-chu-at-lam-nen-lich-su-99612.html), [VTV](https://english.vtv.vn/news/celebrating-70th-anniversary-since-uncle-ho-presented-famous-poetry-to-youth-volunteers-20210405163205187.htm)).
- Placement: cards and app only, text only. No portrait, never in the logo, trademark, box front or paid ads.
- Style: Làng Sen (lotus pond, bamboo, thatched house) + one lacquer-red (đỏ son) accent.

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | Open the Lắng board, "Thẻ & hộp" row | New artboard "Lời Bác dạy": Học card front (poem + Làng Sen illustration) and back (21-day "lòng bền" promise) | Publish result lists the file; user looks | ✅ file published (version 9 lists `project/LoiBac.dc.html`). ⚠ Look and feel: user to confirm |
| 2 | The poem on the card | Exact 4 lines above, credited "Chủ tịch Hồ Chí Minh · 1951" | Sources linked above; text matches | ✅ grep matched all 4 lines and the credit |
| 3 | The new artboard | No portrait, photo or likeness of any leader; no `<img>` | Search the artboard source for `<img`; user looks | ✅ 0 `<img>`; illustrations are village, bamboo, lotus and a red sun only |
| 4 | The 7 existing artboards | Unchanged | Only `LoiBac.dc.html` and `canvas.json` are sent | ✅ the publish sent only those two files |
| 5 | New card colours and text | Same fonts and palette + đỏ son #A8322D; text contrast ≥ 4.5:1 | Contrast values computed below | ✅ body 13.86, captions 5.70, red label 5.84, sub text 5.32, heading 12.91 (all :1) |
| 6 | Project docs | Rule "culture-first and timeless" and the leader-image rule are written down | Lines exist in `docs/PRD.md` | ✅ PRD line 5 and line 66 |
