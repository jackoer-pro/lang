# Security

Set up 2026-12-05, before any app code exists. The risks and who might attack are in the [threat model](threat-model.md). Audit again before each release (TestFlight, App Store, and each site change that touches deposits).

## What runs
| Check | Where | Tool, exact version | Run it locally |
| --- | --- | --- | --- |
| Secret scan before each commit | `.githooks/pre-commit` | gitleaks 8.30.1 | Once per clone: `git config core.hooksPath .githooks`, with gitleaks on `PATH` |
| Secret scan of all history | CI `secrets` | gitleaks 8.30.1 (checksum checked) | `gitleaks git . --redact --log-opts="--all"` |
| Static analysis | CI `static-analysis` | Semgrep 1.188.0: OWASP Top 10, secrets, JavaScript, TypeScript, React | `semgrep scan --config p/owasp-top-ten --config p/secrets --config p/javascript --config p/typescript --config p/react --error --metrics=off` |
| Dependency audit | CI, once `package-lock.json` exists | `npm audit --audit-level=high` | The same command |
| Dependency updates | Dependabot, weekly, 7-day cooldown | GitHub | – |
| Abuse tests | CI `dependencies-and-abuse-tests` | `node:test` (built into Node 22.23.5) | `node --test "tests/security/**/*.test.mjs"` |
| Site headers | `site/_headers` (Cloudflare Pages) | `scripts/site-csp.mjs` | `node scripts/site-csp.mjs` after editing the site's inline script or style |
| Claude can't read secrets | `.claude/settings.json` deny rules | – | – |

CI is `.github/workflows/security.yml`. It runs on every push and pull request, with each action pinned to a commit SHA.

## Abuse tests
- **Now:**
  - `site-headers.test.mjs`: injected script, framing, form posts and unknown hosts are blocked.
  - `repo-hygiene.test.mjs`: no credentials, signing files or packing exports in git; actions pinned; Dependabot cooldown; Claude's deny rules. Once `package.json` exists: exact versions, a lockfile, and Dependabot for npm.
- **With the build steps** (named in the threat model):
  - `keys.test.ts`
  - `parent-code.test.ts`
  - `deep-link.test.ts`
  - `permissions.test.ts`
  - `no-network.test.ts`

  Each is an expected result of the IMPLEMENTATION_PLAN step that writes its code.

## Out of scope, and why
- **Server checks** (IDOR, tokens, CSRF, CORS, rate limits, uploads, SSRF): there is no server or API.
- **OWASP ZAP:** the site is static HTML with no forms. Its headers are checked by the tests above and in a browser. Docker isn't available here.
- **GitHub CodeQL:** private repositories need paid GitHub Code Security; Semgrep covers the same ground for free.
- **LLM checks:** Lắng calls no model.

## Needs the owner (can't be done from here)
1. Turn on two-factor sign-in for Apple ID, GitHub, Cloudflare, Google and Expo.
2. In GitHub → Settings → Advanced Security, turn on **Dependabot alerts**.
3. Protect `main` once it exists: pull requests only, with the `security` checks required.
4. Keep EAS signing files (`credentials.json`, `certs/`) only on your computer; `.gitignore` already blocks them.

## Accepted risks (the user's OK)
| Risk | Accepted | Why |
| --- | --- | --- |
| A clone chip copies one key's ID | 2026-12-05, [ADR 0002](../adr/0002-only-lang-keys-pair.md) | Brick has the same limit; the trademark is the tool |
| Deleting Lắng or switching off Screen Time ends a block | 2026-12-05, PRD §4 | Apple's design; detected, and it ends the streak |
