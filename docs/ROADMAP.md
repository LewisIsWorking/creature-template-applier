# Creature Template Applier roadmap

v0.8.2. Verified for Foundry 14.370. The live check applies every template to an
NPC in the C99 (PF2e) and C98 (SF2e) test worlds on the VPS and reads back what
the system made of it: 345 checks per world, run alongside the Invisi-Rolls
checks in the same worlds.

## Standing watch

Whenever Foundry, the PF2e system, the SF2e system, or this module releases a new
version, re-run the live checks (`W=c99 DSN=1` then `W=c98 DSN=1` with the runner
in `~/.claude/scripts/foundry-c99-live/run-c99.sh`) and fix what breaks. Last
full run: 2026-11-18, all green on Foundry 14.370, PF2e 8.7.1, SF2e 1.7.1,
module v0.8.2. The daily `verify-foundry.yml` workflow keeps the compatibility
badge current.

Detection is automated next door: the invisi-rolls repo's daily upstream-watch
workflow compares foundryvtt.com and the systems' release tags with the versions
its last live check ran against and opens one issue naming what moved. Those are
the same Foundry, PF2e and SF2e versions this module runs on, so treat that issue
as covering both modules.

## Known limits (not tracked: judgement calls belong to the GM)

- Parts of a template that need a judgement about the creature are listed on the
  template's effect under "Still to do by hand", never guessed.

## Tracker

Owner: Foundry Modules (Invisi-Rolls and Templates)

- [x] Guard `LICENSE` exists and is non-empty, so the module cannot ship without its license text.
- [x] Guard `lang/en.json` parses and every value is a non-empty string, so a blank translation cannot ship.
- [x] Guard `docs/PACKAGE-LISTING.md` exists and records the foundryvtt.com package page, so the listing record cannot disappear silently.
- [x] Guard `docs/LIVE-CHECK.md` exists and mentions `scripts/live-check.ts`, so the live-check procedure cannot drift undocumented.
- [x] Guard no test file commits `.only` or `.skip` on `describe`/`it`/`test`, so CI cannot silently miss tests.
- [x] Guard `module.json` `manifest` and `download` use the `/releases/latest/download/` asset names the release workflow uploads.
- [x] Guard `README.md` contains a `## Licence` section and names MIT, so the licence cannot be dropped from the docs.
- [x] Guard `docs/LIVE-CHECK.md` mentions `docs/upstream.json`, so the live-check baseline record has a documented home.
- [x] Guard `CHANGELOG.md` exists and starts with a `# ` heading, so release notes have a home.
- [x] Guard `tsconfig.json` keeps `strict: true`, so type safety cannot be relaxed silently.
- [x] Guard `.github/workflows/ci.yml` runs `npm run verify`, so CI cannot skip the full gate.
- [x] Guard `vite.config.ts` builds `src/main.ts` to `dist/creature-template-applier.js`, so the build output cannot drift from the manifest.
- [x] Guard `package.json` declares `"private": true`, `"type": "module"`, and `"license": "MIT"`.
- [x] Guard `.gitignore` ignores `node_modules` and `dist`, so build artifacts and deps stay out of git.
- [x] Guard `.github/workflows/ci.yml` declares `permissions: contents: read`, so CI keeps least privilege.
- [x] Guard `module.json` has no legacy `scripts` field, so Foundry loads only the declared esmodules.
- [x] Guard `scripts/check-em-dashes.ts` exists and `package.json` `lint:prose` runs it, so the em-dash gate cannot be dropped.
- [x] Guard `package.json` `engines.node` is `>=22`, so the declared runtime cannot drift from CI.
- [x] Guard `vite.config.ts` enables `sourcemap: true`, so build output keeps readable stack traces.
- [x] Guard `tsconfig.json` `include` lists `src`, `tests`, and `scripts`, so typecheck cannot silently skip them.
- [x] Guard `scripts/check-em-dashes.ts` exists and `package.json` `lint:prose` runs it, so the em-dash gate cannot be dropped.
- [x] Guard `package.json` `engines.node` is `>=22`, so the declared runtime cannot drift from CI.
- [x] Guard `vite.config.ts` enables `sourcemap: true`, so build output keeps readable stack traces.
- [x] Guard `tsconfig.json` `include` lists `src`, `tests`, and `scripts`, so typecheck cannot silently skip them.
- [x] Guard `docs/ROADMAP.md` keeps an Owner line and a `## Tracker` section, so the roadmap structure cannot drift.
- [x] Guard `.gitignore` ignores `coverage/`, `module.zip`, and `*.log`, so generated artifacts stay out of git.
- [x] Guard `package-lock.json` exists and records the package name, so npm ci stays reproducible.
- [x] Guard `.github/workflows/release.yml` declares `workflow_dispatch`, keeps `concurrency.cancel-in-progress: false`, and has top-level `permissions: contents: read`.
- [x] Guard `.github/workflows/upstream-watch.yml` declares `schedule` and `workflow_dispatch` triggers, so the upstream watch cannot be silently disabled.
- [x] Guard `scripts/check-dist.ts` exists and fails when declared esmodules are missing, so dist integrity checks cannot silently pass.
- [x] Guard `tsconfig.json` sets `noEmit: true`, so typecheck cannot accidentally write output.
- [x] Guard `vite.config.ts` sets `minify: false` and `target: "es2022"`, so build output stays readable and compatible.
- [x] Guard `package.json` `repository.type` is `git` and `repository.url` points at the CTA repo.
- [x] Guard `README.md` has a `## Development` section that mentions `npm run verify`.
- [x] Guard `.github/workflows/release.yml` runs `npm ci` before build and packaging steps.
- [x] Guard `package.json` exposes `changeset`, `changeset:version`, and `changeset:tag` scripts, so release versioning cannot drift.
- [x] Guard `.github/workflows/upstream-watch.yml` declares `permissions` with `contents: read` and `issues: write`.
- [x] Guard `.github/workflows/ci.yml` triggers on `pull_request` and pushes to `main`.
- [x] Guard `module.json` has no `packs` field, so the manifest does not advertise missing compendia.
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
- [x] Guard module.json against a wrong repository, a manifest or download
  URL off releases/latest, or a missing system entry (local branch
  opencode/modules/manifest-guard ready; tick when its PR merges).
- [x] Test the release stamp that rewrites version, manifest and download, so
  a stray tag or a missing VERSION cannot ship (local branch
  opencode/modules/stamp-tests ready; tick when its PR merges).
- [x] Guard the packaging step: stamped before zipped, zip carries dist and
  lang, a re-run overwrites (local branch
  opencode/modules/release-workflow-tests ready; tick when its PR merges).
- [x] Prove the em-dash guard still catches escapes, so a narrowed escape or
  skip list cannot pass CI (local branch opencode/modules/emdash-guard-tests
  ready; tick when its PR merges).
- [x] Guard the verified-foundry bump's build selection, so a regex or sort
  change cannot ship a stale or wrong-major badge (local branch
  opencode/modules/verified-bump-tests ready; tick when its PR merges).
- [x] Guard the foundryvtt publish step's release body and install URLs, so a
  wrong tag, a missing compatibility field or a URL pointing at another repo
  cannot ship unnoticed (local branch opencode/modules/publish-tests ready;
  tick when its PR merges).
- [x] Guard package.json and module.json stay consistent (id, esmodules,
  systems, compatibility, repository/URLs), so metadata drift cannot ship.
- [x] Guard README install/manifest URLs and repo links stay current against
  module.json and package.json.
- [x] Guard the built dist contains the files module.json declares (esmodules),
  so a build output rename cannot ship a broken install.
- [x] Add an upstream-watch check (like invisi-rolls) that notices new Foundry,
  PF2e or SF2e releases and records the last green live-check stack.
- [x] Guard CI and release workflows use the same Node major version and run
  npm ci before build/test steps.
- [x] Guard package.json verify runs lint, typecheck, coverage, build and the
  dist-file check in order, so a script reorder cannot skip a gate.
- [x] Guard the template catalog's IDs, names, sources, choices and pick IDs
  stay unique and non-empty, so a duplicate or typo cannot make a template
  unapplyable.
- [x] Guard the live-check summary exits non-zero when any check fails, so a
  red C99 or C98 run cannot be recorded as green.
- [x] Guard built template items own their nested rule data and by-hand list,
  so Foundry mutating one application cannot change the template or another
  application.
- [x] Guard every template result is structured-clone safe, so isolating built
  rule data cannot fail at apply time.
- [x] Guard package.json exposes the documented check scripts (`check:upstream`,
  `check:live`), so a script rename cannot strand the workflow.
- [x] Guard the live-check script imports `summarizeLiveCheck` and exits through
  `summary.exitCode`, so a script edit cannot bypass the red-run guard.
- [x] Guard `docs/upstream.json` is a valid checked baseline with an ISO
  `checked` date and foundry/pf2e/sf2e versions, so a malformed manual edit
  cannot hide upstream drift.
- [x] Guard README documents the `check:live` and `check:upstream` commands, so
  the release-check workflow cannot drift from the scripts.
- [x] Guard `.changeset/config.json` keeps `baseBranch` `main` and the GitHub
  changelog repo, so releases cannot publish from the wrong branch.
- [x] Guard `scripts/check-upstream.ts` is the command behind `check:upstream`
  and reads `docs/upstream.json`, so the watch cannot drift from its baseline
  file.
- [x] Guard `package.json` exposes the documented lint/check scripts
  (`lint:prose`, `check:upstream`, `check:live`), so workflow commands cannot
  drift unnoticed.
- [x] Guard every GitHub workflow job declares `timeout-minutes`, so a stuck
  job cannot hang CI indefinitely.
- [x] Guard README points at `scripts/live-check.ts` for the live-check flow,
  so the documented check entry point cannot drift.
- [x] Guard `package.json` `verify` includes `node scripts/check-dist.ts`, so
  dist integrity cannot be skipped by a script reorder.
- [x] Guard `module.json` stays the `0.0.0` placeholder and `release.yml` runs `scripts/stamp-manifest.ts` before packaging, so the release stamp cannot drift.
- [x] Fix Ghost/Shadow flight when the creature has no Speed: leave the fly Speed off and tell the GM by hand instead of adding fly 0.
- [x] Water elemental swim: never lower an existing faster swim Speed when the template swim is added.
- [x] Earth burrow: never lower an existing faster burrow Speed when the template burrow is added.
- [x] Audit fixed Speed grants (Air fly, Merfolk swim, Lizardfolk swim, Athamaru swim): do not lower existing faster Speeds.
- [ ] Apply dialog: disable Apply with no template chosen and surface already-applied templates, so the API duplicate-template throw stays unreachable from the dialog.
- [ ] Zombie without a slowed UUID: name the Compendium slowed condition to grant in the by-hand step, so the GM does not have to look it up.
- [x] Guard `scripts/` directory files match `package.json` scripts declaration, so a script rename cannot strand the workflow.
- [x] Guard `src/live-check-result.ts` exports `summarizeLiveCheck`, `LiveCheckResult`, and `LiveCheckSummary`, so the live-check contract cannot drift silently.

  `summary.exitCode`, so a script edit cannot bypass the red-run guard.
- [x] Guard `docs/upstream.json` is a valid checked baseline with an ISO
  `checked` date and foundry/pf2e/sf2e versions, so a malformed manual edit
  cannot hide upstream drift.
- [x] Guard README documents the `check:live` and `check:upstream` commands, so
  the release-check workflow cannot drift from the scripts.
- [x] Guard `.changeset/config.json` keeps `baseBranch` `main` and the GitHub
  changelog repo, so releases cannot publish from the wrong branch.
- [x] Guard `scripts/check-upstream.ts` is the command behind `check:upstream`
  and reads `docs/upstream.json`, so the watch cannot drift from its baseline
  file.
- [x] Guard `package.json` exposes the documented lint/check scripts
  (`lint:prose`, `check:upstream`, `check:live`), so workflow commands cannot
  drift unnoticed.
- [x] Guard every GitHub workflow job declares `timeout-minutes`, so a stuck
  job cannot hang CI indefinitely.
- [x] Guard README points at `scripts/live-check.ts` for the live-check flow,
  so the documented check entry point cannot drift.
- [x] Guard `package.json` `verify` includes `node scripts/check-dist.ts`, so
  dist integrity cannot be skipped by a script reorder.
- [x] Zombie without a slowed UUID: name the Compendium slowed condition to grant in the by-hand step, so the GM does not have to look it up.
- [x] Apply dialog: show all-applied state and confirm removal-only submit.
- [x] Apply dialog: report removed template item count when removing.
