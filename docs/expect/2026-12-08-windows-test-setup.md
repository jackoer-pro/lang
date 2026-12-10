# Expected results: tests and the signing guide on the Windows laptop (2026-12-08)

Found while building step 5: on the owner's Windows laptop `npm test` found 0 tests and still passed, and 6 of the 19 `node --test` security tests failed. The user: "Yes, fix it first" (before committing step 5). Agreed on 2026-12-08:
- **LF everywhere:** `.gitattributes` gives every text file LF line endings on every machine, as on CI and Cloudflare.
- **Fix the signing guide now:** its stage that turns Apple's `.cer` into a `.p12` couldn't read absolute paths in Git Bash.
- **30 s for the route tests:** a cold first run on Windows loads the whole app in the first test.

| # | Given / when | Then I see | Check by | Status |
| --- | --- | --- | --- | --- |
| 1 | `npm test` on this laptop | All 158 tests run (the same as CI); with 0 tests found it fails | Command output | ✅ "Tests: 158 passed, 158 total", exit 0; `npx jest no-such-test` exit 1. Cause: `jest-expo` sets `passWithNoTests`, and `<rootDir>` in `testMatch` became a backslash pattern; now `roots` + `**/*.test.ts?(x)` and `passWithNoTests: false`. The route tests get 30 s (a cold run passed 5 s) |
| 2 | `node --test "tests/security/**/*.test.mjs"` on this laptop | 19 of 19 pass | Command output | ✅ "tests 19, pass 19, fail 0". The hook test reads Git's mode (100755) instead of the disk's |
| 3 | The files in this checkout | Every text file has LF line endings (`git ls-files --eol` shows no `w/crlf`) | Command output | ✅ 124 `w/lf`, 0 `w/crlf` (118 before); new files have no `\r`. `node scripts/site-csp.mjs` now leaves `site/_headers` unchanged |
| 4 | `bash scripts/signing-guide.sh --self-test` in Git Bash | 0 failed, with the key, CSR and `.p12` made at absolute paths | Command output | ✅ "25 passed, 0 failed" (was 21 / 4, and before the path fix the key and CSR failed too). Two real bugs for stage 12-07 fixed: openssl got `/c/Users/…` paths it can't read (only the `-subj` values now skip Git Bash's path conversion), and Git for Windows' grep 3.0 aborts on `-iF`, so the iPhone check refused every profile (now `grep -qi`) |
| 5 | Committing on this laptop | The pre-commit secret scan runs without a line-ending error | The commit itself | ⚠ The hook runs without an error, also with CRLF (the line-ending risk was smaller than thought). But in this clone `core.hooksPath` isn't set, so Git doesn't run it, and gitleaks isn't installed, so it can't scan. CI still scans every push |
| 6 | `npm run keys` refuses a chip from another batch | `already in batches/2027-01-pilot.json`, with `/` on every OS | `keys-script.test.mjs` | ✅ passes on Windows |
| 7 | CI on Linux | Still all green | CI run | ✅ `app` and `security` passed on `main` after merging PR #25 (9642784) |
