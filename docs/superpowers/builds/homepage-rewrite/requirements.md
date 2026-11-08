---
schema: gc.build.requirements.v1
workflow:
  id: homepage-rewrite-site-1
  formula: build-from-convoy
methodology:
  pack: weforge
  name: WeForge Method
producer:
  formula: planning-session
  stage: requirements
  attempt: 1
status: approved
trace:
  upstream: []
  coverage: []
---

# weforge-explorer requirements: the site (homepage-rewrite, part 1)

## Problem Statement

weforge.build's homepage says "The software forge, reimagined." and argues six principles about keys, identity and project-owned context, a trust story the strategy now puts below the fold. WeForge is an opinionated software factory built on Gas City and Radicle that takes a project from idea to delivery, and the page, the description every page carries, the About page, the mobile menu and `agents.md` should say so, and every Pages claim, in `agents.md` and on the `/pages` page, should state the declared contract that runs (the spec's revision of 8 November 2026). The spec, `docs/superpowers/specs/2026-11-07-homepage-rewrite-design.md`, holds the decision and every word of the copy; the plan, `docs/superpowers/plans/2026-11-08-homepage-rewrite.md`, Part 1, carries each task's complete brief into its bead, and its spike settled the checks, the e2e suite's browser on Babbie and the hero's size.

## W6H

Who: a Sonnet 5.5 implementer per task. What: `tests/e2e/marketing.spec.ts` and `tests/e2e/config.spec.ts`; `src/marketing/Home.svelte` and three new components, `Path.svelte`, `Claims.svelte` and `Why.svelte`; the hero token in `public/marketing/marketing.css`; `src/marketing/Meta.svelte`, `index.html`, `public/app.webmanifest`, `src/marketing/docs/about.md`, `src/marketing/MobileNav.svelte`, `public/agents.md`, `src/marketing/docs/pages.md` and `docs/identity.md`. Why: so that the first two lines of the site name the product and its promise, the body shows the promise before it argues it, and every page agrees. Where: the marketing pages, WeForge-owned, and three listed seams. When: the change's first part, after the plan's merge. How: as the four briefs say, the assertions first and red, then the copy, then the layout and the full suite.

## User Stories

As a reader of weforge.build, the first two lines tell me what WeForge is and what it promises; the five steps show me how a change goes from an idea to a merge; three claims tell me why the whole holds together; the factory at work and the trust story follow, short, linking to About.

As an agent fetching `agents.md`, I read the same product in the same words, and how to bring a project in and reach each service. As a publisher reading `/pages`, I learn that publishing is a commit, and the address, label and domains my site can have.

## Technical Stories

As a maintainer, the e2e marketing test asserts the headline, the description on `/` and `/about`, the three section titles and `/agents.md`; `rm -rf node_modules && scripts/weforge-check` passes; and the upstream zones hold.

## Behavior Requirements

- R1: `tests/e2e/marketing.spec.ts` asserts the headline "An opinionated software factory, from idea to delivery.", the new description on both description tags of `/` and on the last of `/about`, the level-2 headings "From idea to delivery", "One maintained whole" and "Why WeForge" exactly, `/agents.md` answering 200 with a body beginning "# WeForge for agents", and `/pages` showing the level-2 heading "Choose a label", in the form the plan's Task 1.1 fixes; `tests/e2e/config.spec.ts` asserts the new headline against a runtime-configured build.
- R2: the homepage is, in order, the hero (the h1 as one text node and a block span in the brand colour, no `<br>`, 68px on wide screens, or 64px if the 1440px line breaks at 68px, with a 72rem measure; the spec's lead; Get started and the statistics unchanged), From idea to delivery, One maintained whole, What's hot and From the Gazette with their new leads, and Why WeForge, every word the spec's; the principles, "What we're reimagining" and the old lead are gone.
- R3: `Meta.svelte`'s default description, `index.html`'s and `public/app.webmanifest`'s descriptions are the spec's; About's description, lead and "On that foundation" paragraph are the spec's, its two links kept; the mobile menu's WeForge and Gazette lines are the spec's; `public/agents.md` is the spec's text to the byte; `docs/identity.md` names the new description.
- R4: the three new sections are laid out as the spec's "The layout" says, from the existing tokens: the path in two columns with a sticky head and a rule joining the numerals, the claims in three columns opening with a short brand rule, the why a centred statement in a 36em measure; one column below 56rem.
- R5: the full e2e suite and `tests/e2e/config.spec.ts` with `VITE_RUNTIME_CONFIG=true` pass on the assembled tree (Task 1.4) and on the merged commit (Task 1.5), with the browser mapping the plan's Global Constraints give.
- R7: `src/marketing/docs/pages.md` is the spec's text under "The Pages page" to the byte, its `Meta` description included: publishing by the canonical `pages` branch and the two files in `.weforge/`, the derived address, a label, the publisher's own domains with the guide's records, the status document, the limits and turning a site off, with nothing of the retired `PUT` or `DELETE`.
- R6: only the files the spec names change, with the two the plan adds (`tests/e2e/config.spec.ts`, `docs/identity.md`); `src/marketing/` imports upstream code through `@app/weforge/upstream`; `package.json` and `package-lock.json` do not change.

## Example Mapping

Given the landing mode at `/`, when the page loads, then the heading "An opinionated software factory, from idea to delivery." is visible, both description tags read "WeForge is an opinionated software factory built on Gas City and Radicle: the tools and the workflow to take a project from idea to delivery.", and the three section titles are visible. Given `/about`, then its last description tag reads the spec's About description. Given `GET /agents.md`, then 200 and "# WeForge for agents" first. Given a 1440px window, then "An opinionated software factory," is one line and "from idea to delivery." a second, in the brand colour; given 390px, then the heading breaks naturally.

## Acceptance Criteria

R1 to R7 hold; each task's checks (`rm -rf node_modules && scripts/weforge-check`) and its run of the marketing spec pass as its brief expects; the full suite passes with no failure on the assembled tree and on the merged commit; publish's preflight passes the `Checks:` line on the assembled tree.

## Out Of Scope

The Explorer beyond the marketing pages and the seams named; the Terms and Pages pages; the mobile menu's other cards; the seed's deploy (part 2, weforge-infra); any word not in the spec.

## Open Questions

None for the build. The plan's "Left to the Mayor" records the points the spec cannot be planned around as written.
