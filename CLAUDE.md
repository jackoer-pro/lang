# Lắng: NFC focus drop for Vietnam

## Context docs
This project is built from six docs in docs/: PRD, APP_FLOW, TECH_STACK,
FRONTEND_GUIDELINES, BACKEND_STRUCTURE and IMPLEMENTATION_PLAN.
- Before each step, read its entry in IMPLEMENTATION_PLAN and the sections it names.
- The docs win over the code. To go beyond them (a new dependency, screen, route,
  API or table), propose the doc change, get the user's OK, update it, then code.
- Progress is in docs/flow-log.md.

## Agent skills

### Issue tracker

GitHub Issues in jackoer-pro/lang (private); in Claude Code cloud sessions use the REST forms (`gh api`). See `docs/agents/issue-tracker.md`.

### Triage labels

The five default roles: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Security
Threat model and checks: `docs/security/`. Before pushing, run
`node --test "tests/security/**/*.test.mjs"`; after editing the site's inline
script or style, run `node scripts/site-csp.mjs`. Never read or commit secrets.
