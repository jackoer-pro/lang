# Threat model

Lắng v1, 2026-12-05. Based on [TECH_STACK](../TECH_STACK.md) and [BACKEND_STRUCTURE](../BACKEND_STRUCTURE.md). There is no server, account or API, so the attacks that matter are on the phone, in the build, and on the site. Mapped to the OWASP Mobile Top 10 (2024) and, for the site, the OWASP Top 10 (2021). The API and LLM lists don't apply: there is no API and no model.

## What's valuable
1. **The block holding.** It is the product. In Cho con, it is also the parent's trust.
2. **A child's data on the phone:** schedules and focus history (personal data under VN law since 2026-01-01).
3. **The key list:** only Lắng keys pair, which protects sales and the brand.
4. **Accounts and signing keys:** Apple Developer, EAS, GitHub, Cloudflare and Google. Whoever holds them can ship an update or change the site.
5. **Deposits:** the site's VietQR and bank details, and the buyers' names, phones and addresses in the Google Sheet.

## Who might attack
- **The owner in a weak moment** (the most common case): wants to scroll. Friction is the defence, not secrecy.
- **A child in Nhà:** motivated, holds the phone, has time and YouTube.
- **Copy sellers:** clone keys or boxes on Shopee.
- **Scammers:** fake "Lắng" pages taking deposits, or fake support on Zalo.
- **Account thieves:** phishing or reused passwords.
- **A poisoned npm package:** the Screen Time libraries are young (0.x).

## Entry points
NFC reads · the `lang://` link (any app or web page can open it) · taps on the notification · the code and schedule inputs · the phone's clock · iOS Settings (Screen Time switch, deleting the app, Date & Time) · App Group data shared with the 3 extensions · iPhone backup and restore · the build (npm packages, our patch, key-list files, EAS credentials) · the static site · the pre-order Google Form and Sheet · Zalo support chats.

## Top risks
| # | Risk | OWASP | Defence | Check |
| --- | --- | --- | --- | --- |
| 1 | **The Mã bố mẹ is guessed** (with waits, moving the clock forward would have skipped them) | M3 | **Decided (grill Q62): 5 wrong tries in a row switch the code off until a parent's key is used.** No waits and no clock, so guessing has at most a 5 in 10,000 chance. The count is kept in the Keychain, so restarting Lắng doesn't reset it | `parent-code.test.ts` |
| 2 | A tag that isn't a Lắng key pairs or unlocks | M3 | Hashed chip-ID list; test coins only in development builds. A clone chip copying one real ID is accepted ([ADR 0002](../adr/0002-only-lang-keys-pair.md)) | `keys.test.ts` |
| 3 | A `lang://` link from a web page or another app ends a block or skips the code | M4 | A link can only open the scan sheet. Nothing in a URL is trusted | `deep-link.test.ts` |
| 4 | The child edits the list or schedules, starts "Đến khi chạm", or uses an emergency unlock in Nhà | M3 | The permission table in BACKEND_STRUCTURE, checked in `store.ts`, not only hidden in the UI | `permissions.test.ts` |
| 5 | The block is escaped by deleting Lắng or switching off its Screen Time access | – | Apple allows this by design. Strict mode during blocks, and the Screen Time passcode guide (iOS 26.4+). Switching off is detected, uses an emergency unlock and ends the streak. **Accepted** | Spike, on the iPhone |
| 6 | A poisoned or broken dependency, or our patch drifting | M2 | Exact versions and a committed lockfile, `npm audit` (high) in CI, Dependabot, reading the diff of every Screen Time library update | CI |
| 7 | Stolen signing credentials or accounts | M1 | 2FA everywhere; credentials only on the owner's computer and `.gitignore`d; gitleaks before commit and in CI; Claude may not read secret files | gitleaks, `repo-hygiene.test.mjs` |
| 8 | The site is changed to show another bank account, or runs injected script | A05, A08 | Strict CSP with hashes for the one inline script and style, security headers, 2FA on GitHub and Cloudflare. **Before deposits open,** the site states the account holder's name for buyers to check in their bank app | `site-headers.test.mjs` |
| 9 | A child's data leaves the phone | M6, M9 | No network code in the app except opening Zalo and the share sheet; no analytics; logs carry no chip IDs or codes; the Keychain is this-device-only; the share image shows only the streak | `no-network.test.ts` |
| 10 | Raw chip IDs leak from the packing read test, making clones easier | M9 | Packing CSVs never go in git; only hashes ship | `repo-hygiene.test.mjs` |
| 11 | Pre-order data leaks from the Google Sheet | – | Only the owner's Google account (2FA) can open it; the form asks for consent; rows are deleted after the warranty year | Manual |
| 12 | Someone on Zalo talks support into unlocking a phone | – | Support can't unlock anything: there is no server. It only sends the "Mất chìa" steps | By design |

The abuse tests named in the Check column live in `tests/security/`. The two `.mjs` tests run now. The `.ts` tests are written with the build steps that create their code, and IMPLEMENTATION_PLAN lists each as an expected result.
