---
schema: gc.build.plan.v1
workflow:
  id: homepage-rewrite-site-1
  formula: build-from-convoy
methodology:
  pack: weforge
  name: WeForge Method
producer:
  formula: planning-session
  stage: plan
  attempt: 1
status: approved
trace:
  upstream:
    - path: requirements.md
      hash: sha256:78dfd861a3074155f5c3b94cf1b888d46cbac324397d8290d46a306cb8ddd7f5
      ids: [R1, R2, R3, R4, R5, R6, R7]
  coverage:
    - id: R1
      status: covered
    - id: R2
      status: covered
    - id: R3
      status: covered
    - id: R4
      status: covered
    - id: R5
      status: covered
    - id: R6
      status: covered
    - id: R7
      status: covered
---

# weforge-explorer implementation plan: the site (homepage-rewrite, part 1)

## Summary

Four dispatched tasks in order: the e2e assertions; the home page; the description, About, the mobile menu and `agents.md`; the layout and the full suite. A fifth task, after the merge and outside the convoy, runs the full suite on the merged commit. Each task's bead carries its complete brief from the change's plan, `docs/superpowers/plans/2026-11-08-homepage-rewrite.md`, Part 1.

## Current System

`src/marketing/Home.svelte` renders the hero ("The software forge, reimagined." at 108px), Get started, the statistics, six principles with a synthesis, What's hot and From the Gazette, inside `Marketing.svelte`'s 70rem layout. `SectionHead.svelte` renders a section's title, lead and link. `Meta.svelte` appends a description to the head, beside `index.html`'s static one. The type tokens live in `public/marketing/marketing.css`. `tests/e2e/marketing.spec.ts` and `tests/e2e/config.spec.ts` (run only with `VITE_RUNTIME_CONFIG=true`) assert the old headline; `docs/identity.md` records the old description. `AGENTS.md` carries the `Checks:` line `rm -rf node_modules && scripts/weforge-check` from the plan's branch. On Babbie the e2e suite runs only with Playwright's browser names mapped to the Nix-built Chrome (the plan's Global Constraints), and the full suite takes about four minutes with its setup.

## Proposed Implementation

1. Task 1.1 (R1): `tests/e2e/marketing.spec.ts` and `tests/e2e/config.spec.ts`; the marketing spec red on three tests, the runtime-configuration spec on one; commit `Assert the new homepage in the e2e suite`.
2. Task 1.2 (R2, R6): `Home.svelte`, `Path.svelte`, `Claims.svelte`, `Why.svelte`, the hero token; screenshots at 1440 and 390; the marketing spec red on two tests; commit `Rewrite the homepage to say what WeForge is`.
3. Task 1.3 (R3, R6, R7): `Meta.svelte`, `index.html`, `public/app.webmanifest`, `about.md`, `MobileNav.svelte`, `public/agents.md`, `src/marketing/docs/pages.md`, `docs/identity.md`; the `agents.md` and `pages.md` diffs against the spec empty; a screenshot of `/pages`; the marketing spec green; commit `Carry the new words to About, agents.md and Pages`.
4. Task 1.4 (R4, R5): the three components' styles; screenshots; the full suite and the runtime-configuration spec green on the assembled tree; commit `Lay out the path, the claims and the why`.
5. Task 1.5 (R5), by hand after the merge: the full suite and the runtime-configuration spec on the merged commit.

| ID | Status |
| --- | --- |
| R1 | covered |
| R2 | covered |
| R3 | covered |
| R4 | covered |
| R5 | covered |
| R6 | covered |
| R7 | covered |

## Non-Goals

No word beyond the spec's; no change to the Terms page, to the Explorer's views, to `playwright.config.ts` or to the dependencies; no new design token.

## Verification

Every task: `rm -rf node_modules && scripts/weforge-check`, ending `WeForge checks passed.` Tasks 1.1 to 1.3: the marketing spec alone, `PLAYWRIGHT_BROWSERS_PATH=/var/mnt/scratch/homepage-rewrite/pw-browsers npm run test:e2e -- tests/e2e/marketing.spec.ts --project chromium`, detached and logged under `/var/mnt/scratch/homepage-rewrite/`, expecting 4, then 3, then 0 failures of 9. Task 1.3: the spec's `agents.md` and Pages blocks and the two files differ in nothing. Tasks 1.4 and 1.5: the full suite, `… npm run test:e2e -- --project chromium`, 91 passed and 14 skipped, and `VITE_RUNTIME_CONFIG=true … tests/e2e/config.spec.ts`, 5 passed. Task 1.1: the latter red on one test. Preflight: the `Checks:` line on the assembled tree.
