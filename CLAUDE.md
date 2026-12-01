## Purpose

This repo holds the Listing at `https://gharvey.dev`. The Listing shows one card for each Project. Each Project has its own repo, its own deploy, and its own Subdomain. The Project entries are in `src/projects.ts`. UI strings are in `src/copy.ts`.

## Agent skills

### Issue tracker

Issues live in GitHub Issues, used through the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
