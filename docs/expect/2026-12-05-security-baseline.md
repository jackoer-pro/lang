# Expected results: security baseline (2026-12-05)

The user said "yes to all" at the Phase 3 gate, including "set up the security checks now". These are my proposed criteria, verified below.

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | The whole history, all branches | No secret found | `gitleaks git . --redact --log-opts="--all"` | ✅ "19 commits scanned … no leaks found" |
| 2 | Semgrep with OWASP, secrets, JS, TS and React packs | 0 findings | `semgrep scan … --error` | ✅ "53 files … 598 Code rules", "Findings: 0". A first run flagged a missing Dependabot cooldown, now fixed (7 days) and tested |
| 3 | The abuse tests | All pass; the npm-only test skips until `package.json` exists | `node --test "tests/security/**/*.test.mjs"` | ✅ tests 13, pass 12, fail 0, skipped 1 |
| 4 | Each guard broken on purpose in a copy | The matching test fails | Copies with an `onclick`, an edited script with stale headers, an unpinned action, a tracked `.env`, and `"expo": "~58.1.1"` | ✅ each gives exactly the expected `not ok`; restoring gives fail 0 |
| 5 | A commit with a GitHub token staged | The pre-commit hook stops it; a clean commit goes through | Temporary clone with `core.hooksPath .githooks` | ✅ "leaks found: 1 … The commit was stopped", exit 1; clean commit exit 0 |
| 6 | The site with `site/_headers`' CSP, at 390 and 1440 wide | Looks the same, fonts load, the stream line draws, no console errors | Playwright with the header applied | ✅ 0 errors; stream path 603 / 566 characters (566 without CSP); Lora and Be Vietnam Pro loaded; screenshot matches |
| 7 | A script injected into that page | Blocked | Playwright adds an inline `<script>` | ✅ `injectedScriptRan: false`, 1 CSP violation reported |
| 8 | The CI workflow and Dependabot config | Valid YAML, every action pinned to a commit SHA, gitleaks checksum-checked | YAML parse plus the repo-hygiene test | ✅ "yaml ok"; pinned test passes. ⚠ Not run on GitHub from here: this session can't read Actions results. Check the **security** run in the repo's Actions tab after this push |
| 9 | Claude in this repo | Can't read `.env`, `credentials.json`, signing files or packing exports | `.claude/settings.json` deny rules plus test | ✅ valid JSON; the test passes |
| 10 | The threat model | One page, entry points, top risks mapped to OWASP with a check for each, the clock risk with a proposed fix | Read `docs/security/threat-model.md` | ✅ 12 risks; risk 1 proposes a cap of 10 wrong tries (needs the user's OK) |
