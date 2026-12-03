# How phone-blocker apps are built, and what users complain about

Checked 2026-12-03. Sources: the apps' sites and help centres, App Store listings and reviews (US, UK, Austria), Trustpilot, Opal's community forum, and Foqos's source code. Tab names for Bloom, Brick and Opal come from current App Store screenshots. **Reddit could not be reached**, so no claim rests on it. "Not found" means not confirmed.

## What matters most for Lắng
- **The physical key is the only normal way out.** Brick and Bloom start a block from the app and end it only with a tap. The exception is a small, slowly refilled supply of emergency unlocks: Brick 5, Bloom 3 plus 1 a month, Foqos 3 every 4 weeks, Opal 1 a week.
- **Brick puts "end only by tap" in the schedule form.** The "Ends" field can be "On Brick Tap": "Without one, you'll need to emergency unbrick to end this session."
- **Every product has the same two top complaints:** schedules not starting or ending on time, and escaping by switching off the app's Screen Time access in iOS Settings.
- **iOS 26.4 changes the second one.** Opal's help centre says a Screen Time passcode can now lock a third-party app's Screen Time access. On older iOS, Face ID gets around it.

## Navigation
| App | Bottom tabs | Highlights |
| --- | --- | --- |
| Bloom | Home · Schedules · Friends · Insights | Home: card visual, mode picker, streak, focus and screen time today. Schedules: list with emoji, days, time range, toggle, +. Friends: leaderboard (needs an account). Settings: gear on the profile screen. |
| Brick | Full bar not found; a Schedule tab and a Settings area confirmed | Home: today's blocked time, Brick visual, mode carousel, "Tap or Hold to Brick". Up to 10 modes, 50 items each, block or allow lists. Schedule form: name, start, end time or "On Brick Tap", mode, repeat days; one active at a time; must be unblocked to edit. |
| Opal | Home · Timer · Apps · Rules (order not confirmed) | Score (sleep, focus, rest), streak, weekly report vs peers. Schedule: name, block or allow-only, time, days, difficulty, "Hold to Commit". |
| Foqos | No tab bar: one scrolling screen | 4-week activity heatmap, profiles carousel ("Hold to Start"), settings and support. Schedules "take 15 minutes to update". No account. |
| ScreenZen, one sec, Jomo, Unpluq | Partial | Daily goals (ScreenZen), streaks, weekly reports, a "Lost Tag" switch (Unpluq). |

## Insights seen
Focus time by day, week and lifetime; streaks; "days saved"; pickups and top apps (needs iOS's report extension); weekly report. Goals as a feature: only ScreenZen's daily goal; Opal shows goals only in onboarding.

## Escapes
| | Emergency unlocks | Strict mode | Lost device | Screen Time switch-off |
| --- | --- | --- | --- | --- |
| Brick | 5, no wait; refilled by support in 1–2 business days; tied to the account | Strict Mode toggle; without it, deleting the app ends the block | Any Brick works with any phone; a new one costs $59 | An older FAQ: switching access off counts as an emergency unbrick |
| Bloom | 3, plus 1 a month | Strict Mode; **Child Mode** turns off emergency exits, locks schedules, and lets only the parent's card change settings | Spare cards; lifetime free replacement of faulty cards | Not found |
| Opal | 1 a week, unblocks for 1 hour | Hard Mode (paid), uninstall protection, PIN | – | Lock with a Screen Time passcode on iOS 26.4+ |
| Foqos | 3 every 4 weeks (2–8 selectable); can be turned off with a warning | Hard Mode, password-protected profiles | Must scan the original tag; extra tags can be approved | "No account required. No tracking." |
| Unpluq | 5 minutes, once a day | Block uninstall | "Lost Tag" switch, 5 uses per account | Not found |

## Complaints and responses
**Brick:** schedules unreliable; bypass by switching off Screen Time access; App Picker crashes and lost settings; emergency unbricks used up; lost device and failed scans; deliveries and unwanted email (Trustpilot 3.1 from 9). Response: 30-day returns with a free label, frequent review replies pointing to email.

**Bloom:** schedules wrong; picker crashes; a card that didn't work with an iPhone 13 Pro; slow support (Trustpilot 1 star). Response: 30-day returns, lifetime replacement of faulty cards, reply within 1 business day, in-app support asking for device model and iOS version.

**Opal:** a redesign broke blocking and progress; paywalls; stuck blocked after deleting the app (an Apple bug, fixed by a Screen Time reset); related apps blocked together; slow human support (~2 business days).

## Onboarding
- **Brick:** about 7–8 screens: email sign-in, Screen Time permission, pick a purpose, choose apps, tips. No pairing; any Brick works.
- **Foqos:** 3 intro screens, then create a profile and pick how it unlocks.
- **Opal:** about 27 steps, including a quiz, a paywall and friends.

## Sources
- Brick: [FAQ](https://getbrick.com/pages/faq) · [Emergency Unbricks](https://getbrick.com/pages/emergency-unbricks) · [Replenish](https://support.getbrick.com/en/articles/7950209) · [Schedule](https://support.getbrick.com/en/articles/5966913) · [Schedule troubleshooting](https://support.getbrick.com/en/articles/10362561) · [Stricter](https://support.getbrick.com/en/articles/5288897) · [Setup](https://support.getbrick.com/en/articles/10360513) · [Won't scan](https://support.getbrick.com/en/articles/11752577) · [Returns](https://support.getbrick.com/en/articles/14389569) · [App Store](https://apps.apple.com/us/app/brick-ditch-distractions/id6448794069) · [Trustpilot](https://www.trustpilot.com/review/getbrick.com)
- Bloom: [Site](https://bloom.inc/) · [FAQ](https://bloom.inc/pages/faq) · [Refunds](https://bloom.inc/policies/refund-policy) · [App Store](https://apps.apple.com/us/app/bloom-conquer-screen-time/id6736728158) · [Trustpilot](https://www.trustpilot.com/review/bloom.inc)
- Opal: [Help centre](https://help.opalapp.com/) · [Emergency Pass](https://help.opalapp.com/article/how-to-use-your-emergency-pass) · [Schedules](https://help.opalapp.com/article/how-to-use-schedules) · [Lock Screen Time access](https://help.opalapp.com/article/how-to-lock-opals-screen-time-access) · [Blocking issues](https://help.opalapp.com/article/why-isnt-blocking-working-correctly) · [Community: stuck after deleting](https://community.opalapp.com/t/opal-continues-to-make-my-phone-unusable-after-deleting-the-app/1127) · [Onboarding (screensdesign)](https://screensdesign.com/apps/opal-screen-time-control/)
- Foqos: [GitHub](https://github.com/awaseem/foqos) · [App Store](https://apps.apple.com/us/app/foqos/id6736793117)
- Others: [Unpluq FAQ](https://www.unpluq.com/pages/faq) · [ScreenZen](https://apps.apple.com/us/app/screenzen-screen-time-control/id1541027222) · [one sec](https://apps.apple.com/us/app/one-sec-screen-time-focus/id1532875441) · [Jomo](https://apps.apple.com/us/app/jomo-screen-time-blocker/id1609960918)
