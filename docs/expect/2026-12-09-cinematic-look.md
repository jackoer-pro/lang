# Expected results: a cinematic, cultural look for the app (2026-12-09)

The user, after seeing the Step 6 gallery: the app should feel modern, cinematic and Vietnamese, peaceful and close to nature, "like a Japanese film", with the drop as a real drop in nature. We take that kind of film's mood (sky, light, painted detail, stillness), not any film's art or characters.

## Round 1: the direction (2026-12-09)
- **App first:** the app's boards, guidelines and components now; the pre-order site, printed card and box follow once the app's look is liked.
- **Hero moments:** the full scene on the Lắng tab, Setup and the share image; everyday screens stay calm, with the scene's colours as accents.
- **Lotus pond at dawn:** a still pond, lotus leaves, thin mist, first light ("Nước lắng thì trong").
- **Painted + drawn:** a painted sky-and-water image behind; the drop and the moving light drawn in code on top. Creative Claw has 2 credits and one painted image needs about 12, so the scene is painted in code for now and shipped as an image.
- **Light, not effects:** cinematic through sky, light, depth, mist, reflections and stillness; no lens flares, glows or light streaks (also in PRODUCT.md).

Two directions went on the Lắng canvas (rows "Hướng A" and "Hướng B", 3 boards each). The user asked why the drop was so big, and chose **A, Huế, made plainer in Apple's style** (12-09).

## Round 2: the real screens (2026-12-09)
Agreed: direction A made plainer (the dawn pond across the top like Apple Weather, the Huế pavilion across the water, a small drop under a thin roof edge, no heavy window bars, grouped lists below, one dark wood colour for what you can press); the Lắng tab and Tiến bộ as working screens with sample data; seen in the web preview inside an iPhone outline; words cut with the installed humanizer (sound-human) and the design skill's copy pass, before and after list OK'd by the user. The pond ships as an image, because the iPhone's SVG drawing has no cloud and water texture filters; the drop and ripple are drawn and moved in code on top.

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | Before code | FRONTEND_GUIDELINES and APP_FLOW describe the Huế dawn look and the shorter words | The user OKs the docs change | ✅ 12-09: FRONTEND_GUIDELINES (Huế look, `ink` dark wood `#3A2F28`, pond scene, window chart, stepping stones), APP_FLOW (words table), PRD colour line and a plan note; the user OK'd them first |
| 2 | Lắng tab, idle, 390 wide | The dawn pond across the top, a small drop under the roof edge, the wordmark; below it the block list, length, "Lắng lại" and one status line; lots of space | Phone-framed screenshot + screen test | ✅ iPhone 13 frame screenshot; `screens.test.tsx` › "idle"; fits at 375 × 667 and 430 × 932 too, with "Lắng lại" above the tab bar |
| 3 | The user touches their drop | The drop falls, rings spread over about 1.6 s, the screen changes to "Đang lắng"; with Reduce Motion, a fade instead | Screen test + recording | ✅ / ⚠ `screens.test.tsx`: the fall runs, and with Reduce Motion it does not. On the page, the falling drop ends 5 px from where the rings start, a 9.6-wide bead waits at the eave while blocked, and the drop is back to 24 after opening. Smoothness waits for an iPhone recording (the hidden browser pane slows animations) |
| 4 | Tiến bộ | Calm paper screen: today, the chart drawn as window bars, 21 stepping stones | Screenshot | ✅ Screenshots of Tuần and Tháng (30 thin bars, 10/11 to 9/12); `screens.test.tsx` › "Tiến bộ" and "Tháng" |
| 5 | Every word on these screens | Fewest words, plain Vietnamese, checked with the humanizer and the design skill's copy pass | The before and after list, OK'd by the user | ✅ The user OK'd the before and after list (12-09); the tests check that the dropped words stay dropped |
| 6 | 375 / 430 wide, text at 1.35×, VoiceOver | Nothing cut off; every control labelled; 44-point touch targets; contrast ≥ 4.5:1 | Tests | ✅ Three-size page: nothing cut off, no sideways scroll; every text capped at 1.35× (test); labels, 44-point targets and contrast by the component and token tests (`ink` 11.0:1, past bars on their track 3.1:1) |
| 7 | Standing checks | typecheck, lint, Jest, security tests pass; no new dependency | Command output | ✅ typecheck, lint, Jest 203/203, security 19/19, no console errors; no new dependency (the picture is `assets/pond.jpg`, 100 KB) |

Found while checking: on the web preview a long tab screen pushed the tab bar off the bottom (expo-router's `TabSlot` never shrinks). Fixed in `src/app/(main)/(tabs)/_layout.tsx`.
