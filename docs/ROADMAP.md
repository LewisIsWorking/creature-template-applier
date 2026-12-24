# Creature Template Applier roadmap

v0.8.3. Last live check: Foundry 14.370, PF2e 8.7.1, SF2e 1.7.1 (2026-11-28);
14.371 / 8.7.2 / 1.7.2 owed (issue #40).

## Standing watch

Whenever Foundry, the PF2e system, the SF2e system, or this module releases a new
version, re-run the live checks (`W=c99 DSN=1` then `W=c98 DSN=1` with the runner
in `~/.claude/scripts/foundry-c99-live/run-c99.sh`) and fix what breaks. Last
full run: 2026-11-18, all green on Foundry 14.370, PF2e 8.7.1, SF2e 1.7.1,
module v0.8.2. The daily `verify-foundry.yml` workflow keeps the compatibility
badge current.

The invisi-rolls repo's daily watch opens the one issue for both modules. `npm run check:upstream` here still prints the drift by hand.

## Known limits (not tracked: judgement calls belong to the GM)

- Parts of a template that need a judgement about the creature are listed on the
  template's effect under "Still to do by hand", never guessed.

## Tracker
This tab works from its cycle roadmap; no new tracker items.

Owner: Foundry Modules (Invisi-Rolls and Templates)

- [ ] foundryvtt.com package listing (waiting on Lewis: the package page does
  not exist yet (the URL 404s) and no FOUNDRY_RELEASE_TOKEN secret is set;
  create it with docs/PACKAGE-LISTING.md. Until then the release workflow warns
  and skips the publish step).
- [x] Tokenless dry-run for the foundryvtt publish step (local branch
  opencode/modules/foundry-dryrun ready: DRY_RUN=true validates the release
  body with no token; tick when its PR merges).
- [x] Daily releases-page fetch times out instead of hanging the workflow
  (local branch opencode/modules/bump-timeout ready; tick when its PR merges).
- [x] Publish step warns and skips with no release token (local branch
  opencode/modules/publish-skip ready; tick when its PR merges). For
  creature-template-applier, which has no token yet; Invisi-Rolls has its token
  and live package page now, so its release step keeps failing loudly when the
  token is missing.
- [x] Release step wiring: the release workflow runs the publish script it
  tests for the release it just cut, with the token and repo the script reads,
  and only on the same condition the packaging step uploads on (local branch
  opencode/modules/publish-workflow-tests ready; tick when its PR merges).
- [x] README install snippet and module.json release URLs agree, so a stale
  pinned release cannot ship in a copy-paste install (local branch
  opencode/modules/readme-install-guard ready; tick when its PR merges).
- [x] Workflow jobs time out instead of hanging for hours (local branch
  opencode/modules/workflow-timeouts ready; tick when its PR merges).
- [x] Test the release stamp that rewrites version, manifest and download, so
  a stray tag or a missing VERSION cannot ship (local branch
  opencode/modules/stamp-tests ready; tick when its PR merges).
- [x] Prove the em-dash guard still catches escapes, so a narrowed escape or
  skip list cannot pass CI (local branch opencode/modules/emdash-guard-tests
  ready; tick when its PR merges).
- [x] Add an upstream-watch check (like invisi-rolls) that notices new Foundry,
  PF2e or SF2e releases and records the last green live-check stack.
- [x] Fix Ghost/Shadow flight when the creature has no Speed: leave the fly Speed off and tell the GM by hand instead of adding fly 0.

- [x] Zombie without a slowed UUID: name the Compendium slowed condition to grant in the by-hand step, so the GM does not have to look it up.
- [x] Apply dialog: show all-applied state and confirm removal-only submit.
- [x] Apply dialog: report removed template item count when removing.
About 70 guard tests pin the release, docs and workflow surfaces (Nov 2026); see `tests/`.
