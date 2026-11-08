# The homepage rewrite: implementation plan

Date: 2026-11-08. Status: planned by the Mayor's session on 2026-11-08,
revised the same day for the spec's Pages revision (the declared contract
and the `/pages` page), awaiting the Mayor's approval. Slug: `homepage-rewrite`. Home:
`weforge-explorer`. Spec:
`docs/superpowers/specs/2026-11-07-homepage-rewrite-design.md` in this
repository, approved by the operator on 7 November 2026 and on `main` since
`b99a60ce`.

> **For agentic workers:** both parts are built by the dispatched path
> (`build-from-convoy` over each part's convoy, slung by the Mayor); each
> part's last task, after its merge, is worked by a hand the Mayor starts
> from the brief written under it. A task's brief is what its bead carries:
> an implementer reads its bead, this plan's Global Constraints and the
> Decisions it names, and the spec's sections it points at, and nothing else
> of the plan is needed. Steps use checkbox (`- [ ]`) syntax.

**Goal:** weforge.build's homepage, the description every page carries, the
About page, the mobile menu and `agents.md` say what WeForge is now, as the
spec writes them word for word, and <https://weforge.build/> serves them.

**Architecture:** part 1, in this repository, is one patch of four tasks:
the e2e assertions first, so that the suite is red;
the home page's copy, with the three new body sections as components under
`src/marketing/`; the description, About, the mobile menu and `agents.md`;
and the layout of the new sections, which ends with the full e2e suite. A
hand reruns the suite on the merged commit. Part 2, in weforge-infra, moves
the seed guest's Explorer pin to that merged commit, and a hand runs the
full `tests/run`, deploys `metal-1` and confirms the live page.

**Tech Stack:** Svelte 5 in its legacy syntax, Vite 8, TypeScript, Playwright
1.61.1 (the e2e suite), Node 24 and npm, all at the versions
`package-lock.json` holds, adding no dependency; the seed guest's
`buildNpmPackage` in weforge-infra, built through `bin/nix`; deploy-rs
through `bin/deploy`.

**Spec:** `docs/superpowers/specs/2026-11-07-homepage-rewrite-design.md`.
It is the text: every word of copy in this change is the spec's.

## Global Constraints

Every task's brief includes these.

- **The spec is the text.** The copy of every element is in the spec's
  sections, which each brief names; copy it word for word and add, drop or
  reword nothing. Apostrophes follow the file they land in: every string in
  a `.svelte` file (markup, attribute values and script strings) writes the
  typographic `’`, as "What’s hot" does today; `.md` files, `index.html`
  and the manifest write the spec's `'`. The spec's arrows (`→`, `↗`) are written as they
  stand.
- **The conventions are `CLAUDE.md`'s:** Svelte 5 in its legacy syntax
  (`export let`, `$:`, stores; no runes), scoped styles from the existing
  tokens, no comments, `undefined` over `null`, and no new dependency:
  `package.json` and `package-lock.json` do not change. Code under
  `src/marketing/` imports upstream stores and functions only from
  `@app/weforge/upstream`, and Svelte components directly.
- **The upstream zones hold** (`docs/upstream.md`): the files this change
  touches are WeForge-owned (`src/marketing/`, `public/marketing/`,
  `public/agents.md`, `AGENTS.md`) or listed seams whose reasons stay true
  (`index.html`, `public/app.webmanifest`, `tests/e2e/marketing.spec.ts`).
  No other file changes. `scripts/upstream-drift` checks it.
- **The checks.** Run them from the worktree's root, every time, as the
  `Checks:` line runs them:
  `rm -rf node_modules && scripts/weforge-check`. On Babbie's virtiofs
  shares `npm ci` fails to remove an existing `node_modules` (`EAGAIN`,
  seen in the spike), so the directory is removed first. Expected last line:
  `WeForge checks passed.` It takes two to three minutes.
- **Formatting.** `npm run check` runs prettier on the `.ts`, `.svelte`,
  `.css`, `.html` and `.json` files; format only the files you touched,
  `npx prettier --write <files>`, never the whole tree.
- **The e2e suite** needs the pinned Radicle binaries and a browser. A
  Claude Code tool call ends after ten minutes, so a run is started detached
  with its output in a log under `/var/mnt/scratch/homepage-rewrite/` (the
  Bash tool's background mode, or `nohup … &`), and the session reads the
  log's end. One e2e run at a time on Babbie: the suite binds fixed ports.
  The preparation, from the worktree's root after the checks:

  ```sh
  ./scripts/install-binaries
  sh /dev/stdin <<'EOF'
  pw=/var/mnt/scratch/homepage-rewrite/pw-browsers
  case "$PLAYWRIGHT_BROWSERS_PATH" in
    /nix/store/*) nix_browsers=$PLAYWRIGHT_BROWSERS_PATH ;;
    *) echo "PLAYWRIGHT_BROWSERS_PATH does not name Babbie's Nix browsers" >&2; exit 1 ;;
  esac
  revision() {
    node -p "require('./node_modules/playwright-core/browsers.json').browsers.find(b => b.name === '$1').revision"
  }
  chrome=$(ls -d "$nix_browsers"/chromium-[0-9]* | head -n 1)
  ffmpeg=$(ls -d "$nix_browsers"/ffmpeg-[0-9]* | head -n 1)
  shell=$pw/chromium_headless_shell-$(revision chromium-headless-shell)
  if [ -L "$shell" ]; then rm "$shell"; fi
  mkdir -p "$shell/chrome-headless-shell-linux64"
  ln -sfn "$chrome" "$pw/chromium-$(revision chromium)"
  ln -sfn "$chrome/chrome-linux64/chrome" "$shell/chrome-headless-shell-linux64/chrome-headless-shell"
  ln -sfn "$ffmpeg" "$pw/ffmpeg-$(revision ffmpeg)"
  EOF
  ```

  It is idempotent. Every e2e command and every screenshot then runs with
  `PLAYWRIGHT_BROWSERS_PATH=/var/mnt/scratch/homepage-rewrite/pw-browsers`
  in front of it, and nothing else of the environment changes (the
  Decisions, "The browsers", say why). Never run `npx playwright install`.
- **Screenshots** of the homepage, for the tasks that change what it looks
  like: build with the landing configuration and serve it, then capture,
  from the worktree's root:

  ```sh
  NODE_CONFIG_ENV=weforge-landing npm run build
  npx vite preview --strictPort --port 4173   # detached; stop it afterwards
  PLAYWRIGHT_BROWSERS_PATH=/var/mnt/scratch/homepage-rewrite/pw-browsers npx playwright screenshot --channel chromium --full-page --viewport-size=1440,900 --wait-for-timeout=3000 http://localhost:4173/ /var/mnt/scratch/homepage-rewrite/<task>-1440.png
  ```

  and the same at `--viewport-size=390,844`; read the images. Stop the
  preview server when done, by its port (`ss -ltnp | grep :4173` gives the
  process), never with `pkill -f`, whose pattern matches its own shell.
- **Public text.** This repository and weforge-infra's scope are bridged to
  their forges: every commit message, note and mail names the change by its
  slug, `homepage-rewrite`, never by a store ID, and carries no credential,
  key, host address or command output beyond a verdict line. The output of
  `bin/nix`, `bin/deploy` and `tests/run` names hosts: it is never pasted
  into a bead, a note, a mail or a commit.
- **Commit subjects.** weforge-explorer: one imperative sentence,
  capitalised, no full stop, at most 50 characters (`CLAUDE.md`).
  weforge-infra: `<area>: <imperative summary>`.
- **weforge-infra's rules** (`AGENTS.md` there): build and evaluate only
  through `bin/nix`; run one Nix command at a time; check `free -m` before a
  heavy evaluation and stop below 1 GiB available; checks run through
  `tests/run`; a deploy is a task of its part, after the merge, on the
  merged commit, with the full `tests/run` on that commit first.

## Review Focus

Inputs the spec implies that no task's tests exercise by themselves; each
line's guard is in the task that owns it.

1. **`npm ci` on virtiofs.** A second `npm ci` over an existing
   `node_modules` failed with `EAGAIN` four times in five tries on
   `/var/mnt/scratch` and `/var/mnt/worktrees`. Publish runs the `Checks:`
   line in a fresh delivery worktree at `push`, and runs it again in that
   worktree when the tree changed or a step restarts, so
   `scripts/weforge-check` alone would fail such a rerun and park the part.
   The line removes the directory first (this plan's branch; Left to the
   Mayor).
2. **Two description tags.** `index.html`'s static
   `<meta name="description">` stays in the head, and `Meta.svelte` appends
   its own, so every page carries two: on `/` both read the new description,
   and on `/about` the last is About's. The assertions read `first()` and
   `last()` (Task 1.1).
3. **A role name is a substring by default.** The headline ends "from idea
   to delivery.", so the section title "From idea to delivery" is found with
   `exact: true` and `level: 2` (Task 1.1).
4. **The browser.** Babbie's Nix-built headless shell renders no glyph of
   Bricolage Grotesque, the display face, so every heading is "hidden" to
   Playwright; the full Chrome of the same build renders them. The
   preparation maps both of Playwright's names to that Chrome (Global
   Constraints).
5. **The hero's measure.** The marketing layout caps the column at 70rem
   and the hero pads it by 3rem each side, so the h1's box is at most 64rem
   (1024px): the spec's 72rem measure is never reached, and the first line
   fits by its size alone (Task 1.2; the spike, (d)).
6. **What a pin move deploys.** The Explorer pin moves from `7c180d8` to the
   merged commit, which also deploys `30961f24` ("Document WeForge Pages")
   and `4362604b`, on `main` and not yet served. Task 1.3 rewrites the
   `/pages` page `30961f24` added, to the declared contract as the revised
   spec gives it, so the pin publishes no word of the retired `PUT` (Left
   to the Mayor, resolved).
7. **The record's link.** "Read this site’s own record →" is a same-origin
   path; it goes through the `link` action so that it navigates in place,
   and it names the seed by its hostname as the spec writes it (Task 1.2).
8. **The runtime-configured build.** `tests/e2e/config.spec.ts` asserts the
   headline too, and skips unless `VITE_RUNTIME_CONFIG=true`, which is how
   the seed builds the site: the ordinary suite never runs it. Task 1.1
   changes its headline and Tasks 1.1, 1.4 and 1.5 run it with the variable
   set; on `main` it passed, five tests in 1:15.

---

## What the spike settled

Run on 2026-11-08 under `/var/mnt/scratch/homepage-rewrite/`, whose logs,
probes and screenshots stay there, and in this worktree. Nothing live was
changed: the hashes were computed by building expressions that change no
file, and the deploy path was read from weforge-infra's documents and
`flake.nix`.

- **(a) The checks on Babbie.** Node 24.21.0 and npm 11.19.0 are on every
  city session's `PATH` (the supervisor's tool path and the system profile);
  `.nvmrc` asks for 24.15.0 and `package.json` for 24 or later.
  `scripts/upstream-drift` needs Node, Git and the last imported upstream
  commit (`e888a949`) among the clone's objects, which every clone and
  worktree of the rig holds; no network. `npm ci` fetches from
  `registry.npmjs.org` (`.npmrc` sets only `min-release-age`), and the
  network is open: a cold cache installed 493 packages in 1:15, a warm one
  in 25 to 60 seconds. `scripts/weforge-check` from a clean clone of `main`
  passed in 3:04 (drift, `npm ci`, `npm run check`, 158 unit tests, the
  build in 9 seconds), peak memory 2 GB. A second `npm ci` over the
  existing `node_modules` failed with `EAGAIN` on `rmdir` twice in three
  tries in scratch and twice in two in this worktree; `rm -rf node_modules`
  first succeeded every time (three `npm ci` runs, then the whole check
  twice, in 2:08 and 1:31). **Settled:** the check holds within one
  ten-minute tool call, so publish's preflight runs it directly, and the
  `Checks:` line is `rm -rf node_modules && scripts/weforge-check`.
- **(b) The e2e suite.** `scripts/install-binaries` fetched `rad`
  1.6.1, `radicle-httpd` 0.26.0 and `rad-artifact` 0.18.0 from
  `files.radicle.dev` in 1.3 seconds, about 57 MB, static musl binaries
  that run as they are. Playwright 1.61.1 wants Chromium revision 1228
  (Chrome 149). Its own download (25 seconds, 644 MB from
  `cdn.playwright.dev`) cannot start on Babbie, whose loader lacks
  `libglib-2.0.so.0`. The city's sessions carry `PLAYWRIGHT_BROWSERS_PATH`,
  naming Babbie's Nix-built browsers at revision 1217 (Chrome 147). Its
  headless shell, which the `chromium` project launches, lays out every
  heading at 0×0, and a screenshot shows the page without one glyph of
  Bricolage Grotesque; its full Chrome renders the page whole (h1
  1000×203). With Playwright's two names linked to that Chrome, the
  marketing test passed alone in 17 seconds without setup and in about 70
  with it. The full suite, `npm run test:e2e -- --project chromium` with
  the global setup (the build and the fixtures), ran 101 tests on `main`:
  87 passed, 14 skipped, none failed, in 3:38. The marketing spec runs alone
  as `npm run test:e2e -- tests/e2e/marketing.spec.ts --project chromium`,
  which still runs the global setup. The assertions Task 1.1 fixes were
  tried on a scratch copy: with only the new headline, the two description
  tests failed and the others passed; with the descriptions and the three
  section titles added, all eight passed. **Settled:** Task 1.4 runs the
  full suite on the assembled tree, detached and logged, about four
  minutes; Tasks 1.1 to 1.3 run the marketing spec alone; Task 1.5 runs the
  full suite on the merged commit.
- **(c) The deploy path.** weforge-infra's flake declares two deploy-rs
  nodes, `metal-1` and `compute-1`; the seed guest has none of its own, so
  it deploys only with the host, `bin/deploy --skip-checks .#metal-1`, and
  a host deploy restarts only the guests whose configuration changed. The
  pin changes the seed's Caddy root alone, so it restarts the seed and
  nothing else, Babbie included, unless `main` carries other undeployed
  changes. `bin/deploy` runs `deploy-guard` inside a guest: it dry-activates
  the host and refuses with exit 3 if Babbie would restart. Operations,
  Deploy and roll back: "A deploy from Babbie that leaves Babbie running can
  proceed." The pins are computed as operations says for the seed's other
  pin: set a hash to `lib.fakeHash`, build, read the real one from the
  mismatch. Run for the current pin with weforge-infra's own nixpkgs,
  through `bin/nix`, changing no file: `fetchgit` of
  `7c180d823919f8c6535483626c943daa8ed52137` gave
  `sha256-ZsmMyMkDBULbcORoMTvFbeh86h/bdTcOfdI92T6GNRM=`, and `fetchNpmDeps`
  of that source gave `sha256-juF44uY1zLwajEprmMWCSyGlOTet76AcXhA+O9Em4Lg=`,
  both the pinned values. `package-lock.json` has not changed since
  `7c180d8`, and this change adds no dependency, so `npmDepsHash` is
  expected to stay; Task 2.1 computes it anyway. Earlier pin moves verified
  with `tests/run --check seed-explorer seed`. **Settled:** the deploy is
  by hand, after the merge, from Babbie, unless the guard refuses.
- **(d) The hero size.** Rendered from a scratch copy with the spec's
  markup (one text node and a block span, the h1's measure 72rem), with the
  full Chrome, for 56 to 72px at viewports from 768 to 1920px. At 1152px and
  wider the column is 1024px, and "An opinionated software factory," stays
  on one line at every size from 64 to 72px, measuring 912 (64px), 937
  (66), 961 (68), 992 (70) and 1014px (72). At a 1100px viewport 70px is
  the largest that fits, at 1024px 64px, and at 900px and below no size
  fits, so the first line breaks before the brand line. **Settled:** 68px,
  which leaves 63px to spare in the column, fits from about 1100px up, and
  leads the 56px section heading by a clear step; the criterion is in
  Task 1.2.
- **Beyond the brief's questions.** The live `agents.md` (at `7c180d8`)
  has no Pages section; `main` adds one, and the spec keeps it, describing
  publishing by a DNS TXT record and a first plain-HTTP `PUT`. weforge-infra's
  operations guide, "WeForge Pages", describes publishing as a commit of
  `.weforge/pages.toml`, and its declared-Pages design says "Pages accepts no
  public write request. The plain-HTTP first `PUT`, the immediate `PUT` and
  the credential refusals of the Pages design are gone." The mobile menu's
  WeForge card still said "The software forge, reimagined.". The operator
  resolved both by the spec's revision of 8 November 2026 (Left to the
  Mayor). The revised `/pages` assertion was tried as the others were: on
  `main` it failed alone, and with the spec's `pages.md` in place the
  marketing spec passed whole; the checks passed over the new page, and a
  screenshot at 1440px showed it rendered in order.

## Decisions this plan makes

Within the spec and its "Left to the builder", settled here so that every
brief can carry them.

- **The `Checks:` line** is `Checks: rm -rf node_modules && scripts/weforge-check`,
  under a `## Delivery` heading in `AGENTS.md`, in weforge-infra's form
  (the spike, (a); Left to the Mayor). It lands with this plan's branch, not
  in part 1's patch, so that it is on `main` when the Mayor slings and
  publish's preflight finds it wherever it reads `AGENTS.md`, as the
  worker's hands' plan landed weforge-infra's line before its first sling.
- **The hero** is 68px on wide screens: `--txt-hero` becomes
  `700 68px/0.94 "Bricolage Grotesque", system-ui, sans-serif` in
  `public/marketing/marketing.css`, the small-screen 50px unchanged, and the
  h1's `max-width` 72rem as the spec says.
- **The three new sections are components:** `src/marketing/Path.svelte`
  (From idea to delivery), `src/marketing/Claims.svelte` (One maintained
  whole) and `src/marketing/Why.svelte` (Why WeForge). `Home.svelte` keeps
  the hero and the What's hot and Gazette sections and wraps each component
  in its `<section class="section">`, so the section rhythm stays in one
  place; each component owns its copy and its layout. This settles the
  spec's choice by the file's size: the three would double `Home.svelte`,
  and the layout task then touches only the components.
- **The stages and claims are data** in each component's script, as the
  principles are today, rendered by `{#each}`: an ordered list of stages,
  each with its numeral, title and body, and a list of claims.
- **The record's link** is the spec's literal path with `use:link`; the
  link "The longer story →" goes to `routeToPath(aboutRoute)` with
  `use:link`. Both take the section-link style, which `SectionHead.svelte`
  scopes to its own head, so the components repeat its five declarations.
- **About keeps its two links:** in the new paragraph "Pages" links to
  `/pages` and "agents.md" to `/agents.md`, as the paragraph it replaces
  does; the words are the spec's.
- **The e2e assertions** are fixed in Task 1.1, in the form the spike tried.
  The `/pages` page keeps its title, "WeForge Pages", so its assertion
  reads the level-2 heading only the new page has, "Choose a label", as the
  revised spec says.
- **The browsers.** The suite runs on Babbie's Nix-built Chrome under both of
  Playwright's names, since neither Playwright's download nor the Nix
  headless shell renders the page. The environment changes, not the
  repository: `playwright.config.ts` is upstream's.
- **The e2e suite runs three times:** the marketing spec alone in Tasks 1.1
  to 1.3, red and then green; the full suite on the assembled tree in Task
  1.4, before publish; the full suite on the merged commit in Task 1.5, as
  the spec's completion asks.
- **The pins** are computed with `lib.fakeHash` in the file itself, as the
  operations guide says for the seed's other pin, and the `version` field
  becomes `1.0.0-<the merged commit's first seven characters>`, as it has
  been.
- **A deploy or a post-merge run is a task of its part,** blocked on the
  part's last dispatched task, labelled `by-hand` and left out of the
  convoy, as the previous changes' were: a convoy's tasks run before
  publish merges, and both need the merged commit. Publish leaves a part
  open while a task beneath it is open; the Mayor closes the part when its
  last task closes.
- **The deploy runs from Babbie, by a hand,** without an escalation, when
  `deploy-guard` passes. weforge-infra's `AGENTS.md` escalates only a deploy
  that restarts Babbie; this one restarts the seed guest. If the guard
  refuses with exit 3, `main` carries a change that restarts Babbie, and
  the deploy becomes the workstation procedure the Mayor escalates (Task
  2.2).
- **The seed's own check runs from Babbie.** Operations, "Deploy the seed",
  names Mani for `cargo xtask check-seed`; it only reads public URLs, and
  Babbie holds a weforge checkout and Cargo through `compute-1`, so the hand
  that deploys runs it there.

## Parts, in order

In the spec's order: part 1, then part 2 when part 1's last task has closed.
Each part's branch is `homepage-rewrite` in its repository, where this
plan's build inputs land before the sling. The dispatched path cuts each
task's worktree from the forge's default branch, or from its blocker's
commit, and publish assembles the tasks' commits in convoy order onto a
delivery branch, so the build's commits reach `main` through publish's
proposal.

### Part 1: weforge-explorer, the site

Repository weforge-explorer, `rad:zfDzx7HXQQjT1x9ue1iMyHsjydQy`, public,
default branch `main`, rig `weforge-explorer` (prefix `wx`, checkout
`/var/home/pentaxis93/src/weforge-explorer`, worktrees under
`/var/mnt/worktrees/weforge-explorer`). Branch `homepage-rewrite`, which
holds the spec, this plan and the build root
`docs/superpowers/builds/homepage-rewrite/`. Built by the dispatched path for
Tasks 1.1 to 1.4: a convoy in that order, `build-from-convoy`, publish's
preflight running the `Checks:` line this plan's branch adds to `AGENTS.md`,
merged through the forge
as Babbie, the Mayor slinging and touching nothing until the merge. Task 1.5
is a task of the part outside the convoy, labelled `by-hand`. Before the
sling the Mayor's merge of this branch has put the root and the `Checks:`
line on `main`.

#### Task 1.1: the assertions

Blocks Task 1.2.

**Files:**
- Modify: `tests/e2e/marketing.spec.ts`, `tests/e2e/config.spec.ts`

**Brief (the bead's description):**

Begin the homepage rewrite of weforge.build (slug `homepage-rewrite`) with
the e2e assertions of the new page, which fail until the later tasks land.
The spec is `docs/superpowers/specs/2026-11-07-homepage-rewrite-design.md`,
"The parts" (part 1's `tests/e2e/marketing.spec.ts` item) and
"Completion"; the plan is
`docs/superpowers/plans/2026-11-08-homepage-rewrite.md`, Global Constraints
and Decisions ("The e2e assertions"), both in this repository. The
`Checks:` line is already in `AGENTS.md`, under "Delivery".

In `tests/e2e/marketing.spec.ts`, make exactly these changes, so that the
landing test asserts the new headline and four tests assert the rest of
the spec's completion (the description on `/` and `/about`, the three
section titles, `/agents.md`, and `/pages`'s new text):

```diff
@@ -1,5 +1,10 @@
 import { expect, test } from "@tests/support/fixtures.js";
 
+const description =
+  "WeForge is an opinionated software factory built on Gas City and Radicle: the tools and the workflow to take a project from idea to delivery.";
+const aboutDescription =
+  "Why WeForge exists: a software factory built so that useful work outlasts whoever did it, and trust grows from a record anyone can check.";
+
 // The marketing site is only served when a deployment opts in via
 // `homepage: "landing"`. Tests set it through the runtime config channel
 // (`window.__CONFIG__`) before the app boots.
@@ -16,7 +21,9 @@ test("landing page is served from / in landing mode", async ({ page }) => {
   await page.goto("/", { waitUntil: "networkidle" });
 
   await expect(
-    page.getByRole("heading", { name: "The software forge, reimagined." }),
+    page.getByRole("heading", {
+      name: "An opinionated software factory, from idea to delivery.",
+    }),
   ).toBeVisible();
   const siteNav = page.getByRole("navigation", { name: "Site" });
   await expect(siteNav.getByRole("link", { name: "Explore" })).toHaveAttribute(
@@ -33,6 +40,55 @@ test("landing page is served from / in landing mode", async ({ page }) => {
   );
 });
 
+test("landing page carries the description and its sections", async ({
+  page,
+}) => {
+  await enableLandingMode(page);
+  await page.goto("/", { waitUntil: "networkidle" });
+
+  const descriptions = page.locator('meta[name="description"]');
+  await expect(descriptions.first()).toHaveAttribute("content", description);
+  await expect(descriptions.last()).toHaveAttribute("content", description);
+  for (const title of [
+    "From idea to delivery",
+    "One maintained whole",
+    "Why WeForge",
+  ]) {
+    await expect(
+      page.getByRole("heading", { level: 2, name: title, exact: true }),
+    ).toBeVisible();
+  }
+});
+
+test("about page carries its description", async ({ page }) => {
+  await enableLandingMode(page);
+  await page.goto("/about", { waitUntil: "networkidle" });
+
+  await expect(page.locator('meta[name="description"]').last()).toHaveAttribute(
+    "content",
+    aboutDescription,
+  );
+});
+
+test("agents.md is served whole", async ({ request }) => {
+  const response = await request.get("/agents.md");
+  expect(response.status()).toBe(200);
+  expect(await response.text()).toMatch(/^# WeForge for agents\n/);
+});
+
+test("pages page states the declared contract", async ({ page }) => {
+  await enableLandingMode(page);
+  await page.goto("/pages", { waitUntil: "networkidle" });
+
+  await expect(
+    page.getByRole("heading", {
+      level: 2,
+      name: "Choose a label",
+      exact: true,
+    }),
+  ).toBeVisible();
+});
+
 test("marketing sub-routes resolve in landing mode", async ({ page }) => {
   test.setTimeout(20_000);
   await enableLandingMode(page);
```

Every page carries two description tags, `index.html`'s and `Meta`'s, so
`/` checks both and `/about` the last, which is `Meta`'s. Change nothing
else in the file.

`tests/e2e/config.spec.ts` asserts the old headline too, in its first test,
which runs only against a build with runtime configuration, as the seed
builds the site. Make the same change to its headline, and nothing else:

```diff
   await page.goto("/");
   await expect(
-    page.getByRole("heading", { name: "The software forge, reimagined." }),
+    page.getByRole("heading", {
+      name: "An opinionated software factory, from idea to delivery.",
+    }),
   ).toBeVisible();
   expect(requests).toBe(1);
```

Verify: the checks as the Global Constraints say, ending `WeForge checks
passed.`; then the e2e preparation and the marketing spec alone, detached,
its log `/var/mnt/scratch/homepage-rewrite/e2e-task-1.1.log`:
`PLAYWRIGHT_BROWSERS_PATH=/var/mnt/scratch/homepage-rewrite/pw-browsers npm run test:e2e -- tests/e2e/marketing.spec.ts --project chromium`.
Expected: 9 tests, 4 failed (the landing test on the headline, "landing
page carries the description and its sections" on the description, "about
page carries its description", "pages page states the declared contract"),
5 passed, "agents.md is served whole" among
them. Then the runtime-configuration spec, detached, log
`/var/mnt/scratch/homepage-rewrite/e2e-task-1.1-config.log`:
`VITE_RUNTIME_CONFIG=true PLAYWRIGHT_BROWSERS_PATH=/var/mnt/scratch/homepage-rewrite/pw-browsers npm run test:e2e -- tests/e2e/config.spec.ts --project chromium`.
Expected: 5 tests, 1 failed ("runtime JSON overrides the bundled homepage",
on the headline), 4 passed. Any other failure is a fault to fix before the
commit.

Commit: subject `Assert the new homepage in the e2e suite`.

- [ ] **Step 1: write the test changes.**
- [ ] **Step 2: run the checks**; expected: `WeForge checks passed.`
- [ ] **Step 3: run the marketing spec**; expected: 4 failed, 5 passed, as
      above.
- [ ] **Step 4: run the runtime-configuration spec**; expected: 1 failed,
      4 passed.
- [ ] **Step 5: commit.**

#### Task 1.2: the home page

Blocked on Task 1.1. Blocks Task 1.3.

**Files:**
- Create: `src/marketing/Path.svelte`, `src/marketing/Claims.svelte`,
  `src/marketing/Why.svelte`
- Modify: `src/marketing/Home.svelte`, `public/marketing/marketing.css`

**Brief:**

Rewrite the homepage's copy and structure, from the spec
`docs/superpowers/specs/2026-11-07-homepage-rewrite-design.md`, "The
homepage" (every subsection: Hero, From idea to delivery, One maintained
whole, What's hot, From the Gazette, Why WeForge, What leaves the page) and
"The layout" ("The hero type" and "The hero markup"). The spec is the text:
copy every title, lead, stage, claim and link label from it word for word.
The plan, `docs/superpowers/plans/2026-11-08-homepage-rewrite.md`, Decisions
("The hero", "The three new sections are components", "The stages and
claims are data", "The record's link"), fixes the structure. The layout of
the three new sections is Task 1.4's; here they are plain stacked content.

`Home.svelte`, in order:

- The hero: the h1 is one text node and one span, the space before the span
  kept, as the spec's "The hero markup" says:
  `An opinionated software factory, <span class="line-two">from idea to delivery.</span>`
  inside `<h1 class="txt-hero">`, with no `<br>`. `h1` keeps its colour and
  its `max-width` becomes `72rem`; `.line-two` is `display: block` in
  `var(--color-text-brand)`, and inside the existing
  `@media (max-width: 44rem)` block it is `display: inline`. The lead is the
  spec's, in the existing `<p class="intro txt-lead">`. `GetStarted` and
  `SiteStats` stay as they are.
- `<section class="section"><Path /></section>`
- `<section class="section"><Claims /></section>`
- What's hot: as today, with the spec's new lead.
- From the Gazette: as today, with the spec's new lead.
- `<section class="section"><Why /></section>`

Remove the `decisions` array, the "What we’re reimagining" section, the
synthesis paragraph and the styles only they used (`.radicle`,
`.decisions`, `.decision`, `.synthesis`), and rename `.reimagined` to
`.line-two`. Keep `.section`'s rhythm (6rem vertical padding, the top
border in `--color-border-subtle`, 3.5rem below 44rem) and the `Meta` tag,
whose description Task 1.3 changes in `Meta.svelte`.

In `public/marketing/marketing.css`, the wide-screen hero token, in the
`.marketing, .marketing-nav` block, becomes
`--txt-hero: 700 68px/0.94 "Bricolage Grotesque", system-ui, sans-serif;`;
the 50px token in the 44rem block stays.

`Path.svelte`: `SectionHead` with the spec's title and lead; an `<ol
class="stages">` of five `<li class="stage">`, from an array in the script
of `{ numeral, title, body }` ("01" to "05", the spec's titles and bodies),
each rendering `<span class="numeral" aria-hidden="true">{numeral}</span>`,
`<h3 class="txt-title-m">{title}</h3>` and `<p class="txt-body">{body}</p>`;
then the link, `<a class="section-link" href="/nodes/seed.weforge.build/rad:zfDzx7HXQQjT1x9ue1iMyHsjydQy/patches" use:link>`
with the spec's label, `link` from `./link`.

`Claims.svelte`: `SectionHead` with the spec's title and lead; a `<ul
class="claims">` of three `<li class="claim">`, from an array of `{ title,
body }`, each `<h3 class="txt-title-m">` and `<p class="txt-body">`.

Both lists drop their markers and indentation (`list-style: none`,
`margin: 0`, `padding: 0`), so that the stacked content reads cleanly until
Task 1.4 lays it out.

`Why.svelte`: `<h2 class="txt-section">` with the spec's title; `<p
class="first txt-title-l">` with the first sentence; `<p class="rest
txt-lead">` with the remaining two; `<a class="section-link"
href={aboutPath} use:link>` with the spec's label, `aboutPath` being
`routeToPath(aboutRoute)` (`routeToPath` from `@app/weforge/upstream`,
`aboutRoute` from `./destinations`).

The two components' links outside `SectionHead` repeat its section-link
style (`padding-bottom: 2px`, `border-bottom: 1px solid
var(--color-border-strong)`, `color: var(--color-text-primary)`, `font:
var(--txt-body)`, `font-weight: 500`, and the hover border colour
`var(--color-text-primary)`).

The hero's criterion: on the screenshots at 1440px, "An opinionated
software factory," is one line and "from idea to delivery." a second, in
the brand colour; at 390px the heading breaks naturally, the span inline.
If the 1440px line breaks at 68px, use 64px and say so in the task's
notes.

Verify: the checks; the screenshots at 1440 and 390 (Global Constraints),
read, against the criterion and the spec's order of sections; then the
marketing spec alone, detached, log
`/var/mnt/scratch/homepage-rewrite/e2e-task-1.2.log`. Expected: 3 failed
("landing page carries the description and its sections", on the
description, "about page carries its description" and "pages page states
the declared contract"), 6 passed, the landing test among them.

Commit: subject `Rewrite the homepage to say what WeForge is`.

- [ ] **Step 1: write the three components.**
- [ ] **Step 2: rewrite `Home.svelte` and the hero token.**
- [ ] **Step 3: format the five files and run the checks.**
- [ ] **Step 4: take and read the two screenshots.**
- [ ] **Step 5: run the marketing spec**; expected: 3 failed, 6 passed.
- [ ] **Step 6: commit.**

#### Task 1.3: the description, About, the mobile menu, agents.md and /pages

Blocked on Task 1.2. Blocks Task 1.4.

**Files:**
- Modify: `src/marketing/Meta.svelte`, `index.html`,
  `public/app.webmanifest`, `src/marketing/docs/about.md`,
  `src/marketing/MobileNav.svelte`, `public/agents.md`,
  `src/marketing/docs/pages.md`, `docs/identity.md`

**Brief:**

Carry the homepage's words to the rest of the site, from the spec
`docs/superpowers/specs/2026-11-07-homepage-rewrite-design.md`: "The
description every page carries", "The About page", "The mobile menu",
"agents.md" and "The Pages page". The spec is the text, word for word. The plan is
`docs/superpowers/plans/2026-11-08-homepage-rewrite.md` (Decisions, "About
keeps its two links").

- `src/marketing/Meta.svelte`: the default of `description` becomes the
  spec's description.
- `index.html`: the `content` of `<meta name="description">` becomes the
  same text. Nothing else in the file changes (it is a listed seam).
- `public/app.webmanifest`: `description` becomes the same text.
- `docs/identity.md`, "Icons and metadata": the sentence "The exact HTML
  and manifest description is: “Browse Radicle repositories, issues, and
  patches.”" names the new description inside the same quotation marks;
  the rest of the sentence and the file stay. It records the description
  the two files carry, and would otherwise be false.
- `src/marketing/docs/about.md`: the `Meta` tag's `description` becomes
  the spec's About description; the `<p class="lead">` holds the spec's new
  lead; in "Built on Radicle", the paragraph that begins "On that
  foundation, WeForge runs an always-on seed" is replaced by the spec's
  paragraph, with "Pages" linked as `[Pages](/pages)` and "agents.md" as
  `[agents.md](/agents.md)`, as the old paragraph links them. The heading,
  the essay, the Gazette paragraph and the closing bet stay.
- `src/marketing/MobileNav.svelte`: the WeForge card's line and the
  Gazette card's line become the spec's; the About card's line and every
  other card stay.
- `public/agents.md`: replaced whole by the text inside the spec's first
  ```` ````markdown ```` fence, under "agents.md", with a final newline.
- `src/marketing/docs/pages.md`: replaced whole by the text inside the
  spec's second ```` ````markdown ```` fence, under "The Pages page", with a
  final newline.

Verify: both files are the spec's to the byte; each command prints nothing:

```sh
spec=docs/superpowers/specs/2026-11-07-homepage-rewrite-design.md
awk '/^````markdown$/{n++; on=1; next} /^````$/{on=0} on && n==1' "$spec" | diff - public/agents.md
awk '/^````markdown$/{n++; on=1; next} /^````$/{on=0} on && n==2' "$spec" | diff - src/marketing/docs/pages.md
```

Then the checks; then a screenshot of `/pages` at 1440, as the Global
Constraints take the homepage's (the URL `http://localhost:4173/pages`),
read for a page that renders whole; then the marketing spec alone,
detached, log `/var/mnt/scratch/homepage-rewrite/e2e-task-1.3.log`.
Expected: 9 passed.

Commit: subject `Carry the new words to About, agents.md and Pages`.

- [ ] **Step 1: change the eight files.**
- [ ] **Step 2: the two `diff`s**; expected: no output.
- [ ] **Step 3: format the Svelte, HTML and JSON files and run the checks.**
- [ ] **Step 4: take and read the screenshot of `/pages`.**
- [ ] **Step 5: run the marketing spec**; expected: 9 passed.
- [ ] **Step 5: commit.**

#### Task 1.4: the layout and the suite

Blocked on Task 1.3 (the convoy's last).

**Files:**
- Modify: `src/marketing/Path.svelte`, `src/marketing/Claims.svelte`,
  `src/marketing/Why.svelte`

**Brief:**

Lay out the homepage's three new sections as the spec
`docs/superpowers/specs/2026-11-07-homepage-rewrite-design.md`, "The
layout", says under "From idea to delivery", "One maintained whole" and
"Why WeForge", from the existing tokens (`--txt-section`, `--txt-title-l`,
`--txt-title-m`, `--txt-lead`, `--txt-body`, `--txt-eyebrow`, the text and
border colours) and breakpoints (56rem, 44rem); nothing new enters the
design system, and no word changes. Task 1.2 made the components and their
markup; this task changes their styles, and their markup only where a
wrapper is needed for the columns. The plan,
`docs/superpowers/plans/2026-11-08-homepage-rewrite.md`, gives in its Global
Constraints the checks, the e2e preparation and the screenshots.

- **Path:** two columns above 56rem, the head (`SectionHead`) in the left,
  sticky below the global header (`position: sticky`, `top` from
  `var(--global-header-height)` plus a gap you choose), the stages in the
  right. Each stage a row: the numeral in Fira Code at `--txt-eyebrow` in
  `var(--color-text-brand)`, the title in `--txt-title-m` beside it, the
  body in `--txt-body` in `var(--color-text-tertiary)` under the title. A
  thin vertical rule in `var(--color-border-subtle)` joins the numerals from
  the first stage to the last; rows are separated by space, not borders, so
  the rule is the only line. The link closes the sequence under the last
  stage. At 56rem and below the head sits above the stages, full width, and
  the rule stays.
- **Claims:** three columns above 56rem, no card borders; each claim opens
  with a short rule, about 2rem long and 2px thick, in
  `var(--color-border-brand)`, then the title in `--txt-title-m` and the body
  in `--txt-body` in `var(--color-text-tertiary)`. One column at 56rem and
  below.
- **Why:** a centred closing statement with generous vertical room: the
  title in `--txt-section`, the first sentence in `--txt-title-l` in
  `var(--color-text-primary)`, the rest in `--txt-lead` in
  `var(--color-text-secondary)`, all within a 36em measure, the link
  beneath.

Where the rule starts and ends and the sticky offset are yours.

Verify: the checks; screenshots at 1440 and 390, full page, read against
the spec's layout. Commit. Then, on that commit, the full e2e suite,
detached, log `/var/mnt/scratch/homepage-rewrite/e2e-task-1.4.log`:
`PLAYWRIGHT_BROWSERS_PATH=/var/mnt/scratch/homepage-rewrite/pw-browsers npm run test:e2e -- --project chromium`
(about four minutes). Expected: 105 tests, 91 passed and 14 skipped, no
failure. Then the runtime-configuration spec, detached, log
`/var/mnt/scratch/homepage-rewrite/e2e-task-1.4-config.log`:
`VITE_RUNTIME_CONFIG=true PLAYWRIGHT_BROWSERS_PATH=/var/mnt/scratch/homepage-rewrite/pw-browsers npm run test:e2e -- tests/e2e/config.spec.ts --project chromium`.
Expected: 5 passed. If a test fails, fix the cause in this task's files (or,
if it lies in an earlier task's file of this change, there), commit the fix
as a further commit of this task, and run both again from the start; a
failure whose cause lies outside the change is reported in the task's notes
by its test title and not worked around. When both pass, append to the
task's notes, with the commit the runs tested:

```sh
gc --city /var/home/pentaxis93/cities/weforge bd --rig weforge-explorer update <this task> --append-notes "e2e chromium on <commit>: 91 passed, 14 skipped, 0 failed; config.spec.ts with runtime configuration: 5 passed"
```

and nothing of the logs.

Commit: subject `Lay out the path, the claims and the why`.

- [ ] **Step 1: style the three components.**
- [ ] **Step 2: format and run the checks.**
- [ ] **Step 3: take and read the screenshots.**
- [ ] **Step 4: commit.**
- [ ] **Step 5: run the full suite**; expected: 91 passed, 14 skipped.
- [ ] **Step 6: run the runtime-configuration spec**; expected: 5 passed.
- [ ] **Step 7: append the line to the notes.**

#### Task 1.5: the suite on the merged commit

Blocked on Task 1.4; outside the convoy; labelled `by-hand`; closed by the
hand that runs it. The spec's completion asks for the suite on the merged
commit, which exists only after publish merges.

**Brief (the bead's description):**

Run weforge-explorer's full e2e suite on part 1's merged commit `<the
merge, filled in by the Mayor>`. The Mayor starts a hand for it:

```sh
gc --city /var/home/pentaxis93/cities/weforge weforge-method hand weforge-explorer homepage-rewrite-e2e --no-attach
```

and sends the charge as its first message:

> You are a hand the Mayor started to run weforge-explorer's e2e suite on
> the merged commit of the change `homepage-rewrite`, in
> `/var/mnt/worktrees/weforge-explorer/weforge-method.homepage-rewrite-e2e`.
> Your task in weforge-explorer's scope is `<task>`; its description is
> this brief. Read `AGENTS.md`, then the plan
> `docs/superpowers/plans/2026-11-08-homepage-rewrite.md`, Global
> Constraints. Run `git checkout --detach <merged commit>` and check that
> `git rev-parse HEAD` is it. Run the checks as the Global Constraints say,
> then the e2e preparation, then the full suite, detached, its log
> `/var/mnt/scratch/homepage-rewrite/e2e-merged.log`:
> `PLAYWRIGHT_BROWSERS_PATH=/var/mnt/scratch/homepage-rewrite/pw-browsers npm run test:e2e -- --project chromium`,
> then the runtime-configuration spec, detached, its log
> `/var/mnt/scratch/homepage-rewrite/e2e-merged-config.log`:
> `VITE_RUNTIME_CONFIG=true PLAYWRIGHT_BROWSERS_PATH=/var/mnt/scratch/homepage-rewrite/pw-browsers npm run test:e2e -- tests/e2e/config.spec.ts --project chromium`.
> When both end with no failure, close the task with
> `gc --city /var/home/pentaxis93/cities/weforge bd --rig weforge-explorer close <task> --reason "e2e chromium on <commit>: <n> passed, <m> skipped, 0 failed; config.spec.ts with runtime configuration: 5 passed; scripts/weforge-check passed"`
> and mail the Mayor the same line with `--notify`. If a test fails, append
> its title alone to the task's notes, leave the task open and mail the
> Mayor the same. Change nothing and commit nothing. Then stop and wait.

The Mayor then closes that session, removes its worktree and branch, and
closes the part.

### Part 2: weforge-infra, the deploy

Repository weforge-infra, `rad:z4UfkCMB1pmskpWMQUutj8yr7aLF3`, private,
default branch `main`, rig `weforge-infra` (prefix `wi`, checkout
`/var/home/pentaxis93/src/weforge-infra`, worktrees under
`/var/mnt/worktrees/weforge-infra`). Branch `homepage-rewrite`, which holds
this part's build root `docs/superpowers/builds/homepage-rewrite/`. Waits on
part 1's close (Task 2.1 takes its merged commit). Built by the dispatched
path for Task 2.1: a convoy of that task, `build-from-convoy`, publish's
preflight running weforge-infra's `Checks:` line, `tests/run --quick`,
merged as Babbie; Task 2.2 is a task of the part outside the convoy,
labelled `by-hand`. Before the sling: this plan's weforge-infra branch
merged, and part 1's merged commit filled into Task 2.1's bead.

#### Task 2.1: the Explorer's pin

The convoy's only task. Blocks Task 2.2.

**Files:**
- Modify: `os/guest/seed/explorer.nix`, `docs/operations.md`

**Brief (the bead's description):**

Move the seed guest's Explorer to weforge-explorer's merged commit `<part
1's merged commit, filled in by the Mayor>`, which carries weforge.build's
rewritten homepage (weforge-explorer's change `homepage-rewrite`; its plan
is `docs/superpowers/plans/2026-11-08-homepage-rewrite.md` there, public at
`rad:zfDzx7HXQQjT1x9ue1iMyHsjydQy`). Work under this repository's
`AGENTS.md`; read `docs/operations.md`, "The seed", first.

1. Check that the seed serves the commit, since `fetchgit` fetches from it:
   `git ls-remote https://seed.weforge.build/zfDzx7HXQQjT1x9ue1iMyHsjydQy.git refs/heads/main`
   names it. If it does not, stop and mail the Mayor.
2. In `os/guest/seed/explorer.nix`: `rev` becomes the commit; `version`
   becomes `1.0.0-<its first seven characters>`; `hash` becomes
   `lib.fakeHash`. Run `free -m` (stop below 1 GiB available), then
   `bin/nix build --no-link .#seed-explorer 2>&1 | grep -E 'specified:|got:'`
   and set `hash` to the `got:` value.
3. Set `npmDepsHash` to `lib.fakeHash`, run the same build and set it to
   its `got:` value; it is expected to equal the old value, since the
   change adds no dependency, and either way the build's value stands.
4. `bin/nix build --no-link .#seed-explorer` succeeds.
5. In `docs/operations.md`, "The seed", the sentence "The Explorer fork is
   at `7c180d823919f8c6535483626c943daa8ed52137`" names the new commit in
   full. Change nothing else.

Never paste the build's other output: it names the build host.

Verify: `free -m`, then `tests/run --check seed-explorer seed`, detached,
its output in `/var/mnt/scratch/homepage-rewrite/infra-checks.log`, read
from its end; expected `tests/run: selected checks passed`. `git diff
--stat` names only the two files.

Commit: subject `seed: move the Explorer pin to <first seven characters>`.

- [ ] **Step 1: check the seed serves the commit.**
- [ ] **Step 2: the `rev`, `version` and source `hash`.**
- [ ] **Step 3: the `npmDepsHash`.**
- [ ] **Step 4: the document's sentence.**
- [ ] **Step 5: `tests/run --check seed-explorer seed`**; expected: passed.
- [ ] **Step 6: commit.**

#### Task 2.2: the deploy of `metal-1` and the live page

Blocked on Task 2.1; outside the convoy; labelled `by-hand`; closed by the
hand that deploys. The Mayor starts it when Task 2.1 has merged and no
other weforge-infra deploy task is open: a deploy of `metal-1` applies
everything on `main`, so an open deploy of another change goes first, by
its own procedure.

**Brief (the bead's description):**

Deploy weforge-infra's merged commit `<the merge of Task 2.1, filled in by
the Mayor>` to `metal-1`, after the full `tests/run` on that commit, and
confirm that <https://weforge.build/> serves the rewritten homepage. The
deploy restarts the seed guest, whose Explorer moved, and should restart
nothing else. A hand the Mayor starts on Babbie runs every step:

```sh
gc --city /var/home/pentaxis93/cities/weforge weforge-method hand weforge-infra homepage-rewrite-deploy --no-attach
```

The command makes
`/var/mnt/worktrees/weforge-infra/weforge-method.homepage-rewrite-deploy`
on a new branch from the forge's head. The Mayor sends this charge as its
first message:

> You are a hand the Mayor started to deploy weforge-infra for the change
> `homepage-rewrite` (weforge.build's rewritten homepage), in
> `/var/mnt/worktrees/weforge-infra/weforge-method.homepage-rewrite-deploy`.
> Your task in weforge-infra's scope is `<task>`; its description is this
> brief. Read `AGENTS.md` and `docs/operations.md`, "Deploy and roll back"
> and "Deploy the seed", first. Never paste the output of `tests/run`,
> `bin/nix` or `bin/deploy` anywhere: it names hosts; record verdict lines.
>
> 1. **The commit.** `git rev-parse HEAD` is `<merged commit>`; if not,
>    `git checkout --detach <merged commit>`.
> 2. **The full run.** `free -m` first, then `tests/run`, detached, its
>    output in `/var/mnt/scratch/homepage-rewrite/infra-full.log`, read from
>    its end until it ends `tests/run: all passed`. Append `Full tests/run
>    passed on <commit> at <UTC time>` to the task's notes with
>    `gc --city /var/home/pentaxis93/cities/weforge bd --rig weforge-infra update <task> --append-notes "…"`.
>    If a step fails, append the failing step's name alone, mail the Mayor
>    the same, and stop.
> 3. **The deploy,** from this worktree. First, Gazette's day: a deploy of
>    `metal-1` applies everything on `main`, and one that changes the
>    `gazette` guest ends a running day (operations, "Gazette's day"). In
>    the `gazette` guest, reached as `docs/recovery.md` reaches a guest (its
>    tailnet name, the operator key, the committed host-key pin, strict
>    checking), `systemctl is-active gazette-day`; while it prints `active`,
>    wait and ask again every thirty minutes. Then the deploy, detached so
>    that the session's tool limit cannot end it:
>
>    ```sh
>    systemd-run --user --unit weforge-deploy-homepage-rewrite --collect \
>      -p WorkingDirectory=$PWD $PWD/bin/deploy --skip-checks .#metal-1
>    ```
>
>    and follow it with `journalctl --user -u weforge-deploy-homepage-rewrite`
>    until the unit ends. If it ends with `refused: this deploy restarts
>    babbie, the guest it runs in` (exit 3), `main` carries a change that
>    restarts Babbie: append that line to the notes, mail the Mayor
>    "homepage-rewrite deploy: refused, it restarts Babbie", and stop; the
>    Mayor escalates the deploy from a workstation, below. Otherwise look for
>    `Deployment confirmed.` and no `De-activating due to error`,
>    `Failed to get activation confirmation` or `failed: deploy-rs rolled
>    the deployment back`; a rollback is a failed deploy to report, not to
>    retry. Note which `microvm@` units it restarted; expected: the seed's
>    alone.
> 4. **Deploy the seed**, as operations says. In the `seed` guest, reached
>    the same way: `registry
>    --version` and `observatory --version` name the release in
>    `os/guest/seed/tools.nix`; `sudo systemctl start
>    weforge-seed-observatory@stats.service` exits 0 and
>    `/var/lib/weforge-seed/observatory/stats.json` is newer than the deploy.
>    Then the seed's check from a checkout at the seed's pin: fetch the
>    tags into Babbie's weforge checkout
>    (`git -C ~/src/weforge fetch --tags https://seed.weforge.build/zyT4ocmuv2yx1aT2B9CQVwtVoFzr.git`),
>    make a detached worktree of it at the `rev` of the `release` set in
>    `os/guest/seed/tools.nix`
>    (`git -C ~/src/weforge worktree add --detach /var/mnt/scratch/homepage-rewrite/weforge-check-seed <rev>`),
>    and run there, with
>    `CARGO_TARGET_DIR=/var/mnt/scratch/homepage-rewrite/target`,
>    `cargo xtask check-seed` without `--expect`, since the seed's pin
>    carries no tag; compare the version and commit
>    `https://seed.weforge.build/registry` reports with the pin. Record the
>    summary line, then remove the worktree with `git -C ~/src/weforge
>    worktree remove` and the target directory.
> 5. **The live page.** In a fresh `mktemp -d` directory:
>
>    ```sh
>    curl -fsS https://weforge.build/ -o index.html
>    grep -c 'WeForge is an opinionated software factory built on Gas City and Radicle' index.html
>    main=$(grep -o '/assets/index-[A-Za-z0-9_-]*\.js' index.html | head -n 1)
>    curl -fsS "https://weforge.build$main" -o main.js
>    grep -c 'An opinionated software factory,' main.js
>    about=$(grep -o 'about-[A-Za-z0-9_-]*\.js' main.js | head -n 1)
>    curl -fsS "https://weforge.build/assets/$about" | grep -c 'The homepage says what it does'
>    pages=$(grep -o 'pages-[A-Za-z0-9_-]*\.js' main.js | head -n 1)
>    curl -fsS "https://weforge.build/assets/$pages" | grep -c 'Choose a label'
>    curl -fsS https://weforge.build/agents.md | head -n 3
>    ```
>
>    Each count is at least 1, and `agents.md` begins `# WeForge for agents`
>    followed by "WeForge is an opinionated software factory built on Gas
>    City and Radicle." The headline is rendered by the page's script, so
>    it is read from the script the page loads.
> 6. **The recovery outputs.** The merge changed one of the four recovery
>    outputs (the Explorer's source), so rebuild and root them on Babbie
>    from this commit, as `docs/bootstrap.md`, "Keep recovery tools
>    available", says for the controller, one command at a time. Append
>    `Recovery outputs rebuilt on Babbie from <commit>` to the notes.
> 7. **Close.** `gc --city /var/home/pentaxis93/cities/weforge bd --rig weforge-infra close <task> --reason "Deployed <commit> to metal-1 from Babbie at <UTC time>, confirmed with no rollback; the seed's checks passed; weforge.build serves the homepage-rewrite headline, description, About, agents.md and /pages"`,
>    and mail the Mayor the same with `--notify`. Then stop and wait.

**If the guard refuses** (Babbie would restart), the deploy becomes the
workstation procedure the worker's hands' and the Mayor's channel's deploys
used: the Mayor escalates to the operator with the commands, the merged
commit and the passing full run. On Babbie the commit goes to the
workstation over SSH, as bootstrap's refresh does (`git -C
~/src/weforge-infra fetch rad`, then `git -C ~/src/weforge-infra push
oreb:src/weforge-infra <commit>:refs/heads/reviewed`). On Oreb, in
`~/src/weforge-infra`: `systemctl --user stop weforge-mirror.timer`, wait
for `weforge-mirror.service` to end, `git merge --ff-only reviewed`, `git
status --porcelain` prints nothing, then:

```sh
systemd-run --user --unit weforge-deploy-homepage-rewrite --collect \
  -p WorkingDirectory=$HOME/src/weforge-infra \
  -E WEFORGE_INFRA_OPERATOR_KEY=$HOME/.ssh/id_ed25519 \
  $HOME/src/weforge-infra/bin/deploy --skip-checks .#metal-1
journalctl --user -u weforge-deploy-homepage-rewrite -f
```

with the same verdicts as step 3, then `systemctl --user start
weforge-mirror.timer`. When Babbie and the city are back, the Mayor starts
the hand again for steps 4 to 7, the close naming Oreb.

The workstations' recovery outputs, Mani's and Oreb's, are rebuilt from
the same commit by the operator as bootstrap says; the Mayor names it in its
next briefing. The Mayor closes the part when this task closes, then checks
the epic's completion against the parts' evidence.

## What each rig part needs before the sling

| Part | On the rig's `main` before the sling | `artifact_root` the Mayor passes |
| --- | --- | --- |
| 1 weforge-explorer | this branch, `homepage-rewrite`, merged: the spec, this plan, the `Checks:` line in `AGENTS.md` and `docs/superpowers/builds/homepage-rewrite/{requirements,implementation-plan,tasks}.md`, status `approved` | `docs/superpowers/builds/homepage-rewrite/` |
| 2 weforge-infra | this plan's weforge-infra branch `homepage-rewrite` merged: the same three files under `docs/superpowers/builds/homepage-rewrite/`; part 1 closed and its merged commit filled into Task 2.1's bead | `docs/superpowers/builds/homepage-rewrite/` |

The sling, for each, is the fragment's form with that root's three paths in
`requirements_path`, `plan_path` and `decomposition_path`,
`interaction_mode=autonomous`, `push=true`, `open_pr=true` and the inherited
`drain_policy=separate`; the convoy holds the part's dispatched tasks in plan
order (1.1 to 1.4; 2.1) and not its `by-hand` task. Before part 2's sling the
Mayor fills part 1's merged commit into Task 2.1's bead (`gc --city <city>
bd --rig weforge-infra update <task> --description …`), and before each
`by-hand` task it fills the merge it names.

## The beads, before the merge

The planning session creates each rig part and its tasks before the Mayor
merges this plan's branches, so that each root's `tasks.md` names its beads
on `main` when the Mayor slings: in the rig's scope, with the fragment's
command forms, the part an epic labelled `homepage-rewrite` and
`member:<repository>` at P1 with no parent, each task a child with
`--no-inherit-labels -l homepage-rewrite -p 1` and its brief from this plan
as its description, Tasks 1.5 and 2.2 labelled `by-hand` too, and `bd dep
add <later> <earlier>` in each part's plan order (1.2 on 1.1, 1.3 on 1.2,
1.4 on 1.3, 1.5 on 1.4; 2.2 on 2.1). The IDs go into each root's
`tasks.md`, committed on that repository's branch before the push. The
city's scope is the Mayor's: the planning session adds only its own task's
notes there.

## What each part waits on

| Part | Waits on |
| --- | --- |
| 1 | this plan approved and both branches merged |
| 2 | part 1 closed (Task 1.5 passed); Task 2.2 on Task 2.1's merge and on no other weforge-infra deploy task being open |

## The spec's completion condition, mapped

| Condition | Evidence |
| --- | --- |
| <https://weforge.build/> serves the headline "An opinionated software factory, from idea to delivery." | Task 2.2's close: the headline in the script the live page loads (step 5) |
| `/about`, `/agents.md` and `/pages` with their new text | Task 2.2's close: About's and Pages' chunks and `agents.md`'s first lines, live (step 5); the `/pages` e2e test (Tasks 1.4 and 1.5) |
| The description tag as specified | Task 2.2's close: the live `index.html` (step 5); the e2e test on `/` and `/about` (Tasks 1.4 and 1.5) |
| The e2e marketing test passes on the merged commit | Task 1.5's close |
| Part 1 merged with `scripts/weforge-check` passing | publish's record of part 1 (the `Checks:` line at preflight), in its final report under the root |
| Part 2's `tests/run` before its deploy | Task 2.2's notes (the full run) and close (the deploy) |

## Left to the builder

Within the spec and the decisions above:

- The hero between 64px and 68px, should the rendered line at 1440px
  disagree with the spike's measure (Task 1.2).
- The sticky offset of the path's head, and where its rule starts and ends
  (Task 1.4), as the spec leaves them.
- The components' internal CSS, class names beyond those the briefs fix,
  and the wrapper elements the columns need (Tasks 1.2, 1.4).

## Left to the Mayor

Points the spec cannot be planned around as written, planned around here:

- **The `Checks:` line.** The spec writes `Checks: scripts/weforge-check`
  in part 1's patch; the plan's line is
  `rm -rf node_modules && scripts/weforge-check`, and it lands with this
  plan's branch so that it is on `main` before the sling (Decisions). On
  Babbie's virtiofs shares `npm ci` fails to remove an existing
  `node_modules` (`EAGAIN`; four failures in five tries, none after `rm -rf`),
  and publish runs the line in its delivery worktree at `push` and again in
  the same worktree when the tree changed or a step restarts, so the spec's
  line would fail such a rerun and park the part.
  The command the line runs is the same check: `npm ci` removes
  `node_modules` itself before installing. Should the Mayor prefer the
  spec's exact line, a lasting fix is `scripts/weforge-check` removing the
  directory, a change of its own.
- **The retired Pages contract, resolved.** The plan found the spec's
  `agents.md` publishing by a TXT record and a plain-HTTP `PUT`, which
  declared Pages retired on 30 October 2026, and `main`'s undeployed
  `/pages` page (`30961f24`) saying the same, which the pin move would
  have published. On the Mayor's finding the operator decided on
  8 November 2026, and the spec was revised: `agents.md`'s Pages line and
  "Publish a site", and the whole of `/pages`, which joins part 1 (Task
  1.3), state the declared contract from weforge-infra's guide; the mobile
  menu's WeForge card takes the headline; the e2e suite asserts the new
  `/pages`. The change takes the city's task "The public parts for
  declared Pages", which the Mayor has moved under its epic.
- **What that task's epic names beyond the Explorer.** Its epic, "The
  public parts for declared Pages", also names the weforge README's entry
  for Pages, in another repository, and weforge-infra's declared-Pages plan
  queued the operator's requirement that weforge.build's Terms name Pages,
  "in the same change or before it". The spec keeps the Terms unchanged
  and touches no other repository, so neither is in this change: the
  README entry stays with weforge's own task ("weforge: name WeForge Pages
  in What WeForge runs"), and the Terms are the Mayor's to place.
- **Two Pages claims kept.** About's new paragraph ("Pages for a project's
  site under its own domain") and the mobile menu's Pages card ("Publish a
  static site from a repository under your domain.") name only the
  publisher's own domain. Both are true under the declared contract, which
  still serves a declared domain, so the plan keeps their words; a mention
  of the `weforge.page` address would be a revision of its own.
- **The hero's measure.** The marketing layout caps the column at 70rem, so
  the h1's box is at most 64rem and the spec's 72rem measure is never
  reached. Task 1.2 writes 72rem as the spec says, harmlessly, and the line
  fits by its size (68px).
- **The e2e suite's length.** The spec keeps the suite out of the `Checks:`
  line because it needs the Radicle binaries and "about twenty minutes";
  on Babbie it ran in under four minutes with setup. The plan keeps it out,
  as the spec decides; it could join the line later.
- **The browsers.** Playwright 1.61.1 wants Chrome 149; Babbie's Nix set is
  Chrome 147, whose headless shell renders no Bricolage Grotesque, and
  Playwright's own download cannot run on Babbie. The plan maps both names
  to the Nix Chrome. A browser set matching the lock, in
  pentaxis93-nix-config, would retire the mapping; that is a change of its
  own, not filed here.
- **The seed's check from Babbie.** Operations runs `cargo xtask
  check-seed` from Mani; Task 2.2 runs it from Babbie (Decisions). If the
  Mayor holds to Mani, it is a line in the escalation to the operator.
- **Two files the spec's list omits.** `tests/e2e/config.spec.ts`, which
  exists only in this repository, asserts the old headline in a test that
  runs against a runtime-configured build, the way the seed builds the
  site; Task 1.1 changes its headline and Tasks 1.4 and 1.5 run it.
  `docs/identity.md` states the old description as "the exact HTML and
  manifest description"; Task 1.3 names the new one there. Both keep the
  repository's own statements true and change no copy of the page.
- **An addition to `AGENTS.md`.** Beside the `Checks:` line, its section
  says why `node_modules` is removed and that the e2e suite runs before a
  change to the site merges, as `README.md`'s Checks section already asks.
- **Store IDs in public `tasks.md`.** Each root's `tasks.md` names its
  beads by ID, since `build-from-convoy` reads the convoy's items from it,
  in this public repository against the spec's convention that store IDs
  stay in the store, as the previous change's public roots did
  (weforge-method's `mayor-channel-program/tasks.md`).
- **The build bead.** The change's epic holds its brainstorm and plan beads;
  should the arc's graph want a build bead under the epic, the Mayor creates
  it at the plan's approval.

## The review's round

A fresh session, given only the spec, the Mayor's fragment, the previous
change's plan, this plan and its six build inputs, reviewed them on
2026-11-08 and answered "approve with changes". It found the coverage
complete, the copy pointed at rather than restated (the test constants and
the live greps match the spec), Task 1.1's diff applying cleanly and
prettier-clean, the test counts consistent, the inputs in the previous
change's form with both trace hashes correct, the deploy rightly placed and
the public text clean. Three of its claims were checked before the round:
`tests/e2e/config.spec.ts` asserts the old headline and exists only in this
repository (and passed on `main` with runtime configuration, five tests);
`docs/identity.md` states the old description; and `https://weforge.page/`
answers "Publishing is a commit".

Taken, and applied above:

- The retired Pages contract is the plan's first recommendation to the
  Mayor, before part 1's sling, and the option of deploying the spec's
  steps knowingly is gone (Left to the Mayor).
- `tests/e2e/config.spec.ts` takes the new headline in Task 1.1 and runs,
  with `VITE_RUNTIME_CONFIG=true`, in Tasks 1.1, 1.4 and 1.5; listed with
  `docs/identity.md`, which Task 1.3 brings up to date, as the two files the
  spec's list omits.
- The apostrophe rule is by file: `’` in every string of a `.svelte` file,
  `'` in `.md`, `index.html` and the manifest.
- Task 2.2 waits while Gazette's day runs before a deploy, since a deploy of
  `metal-1` applies all of `main`; runs `check-seed` from a detached
  worktree at the seed's pinned commit with its own `CARGO_TARGET_DIR`; and
  rebuilds the controller's recovery outputs, the workstations' named in the
  Mayor's briefing.
- The `Checks:` line's reason is corrected: publish reruns the line in the
  same worktree when the tree changed or a step restarts, not always.
- Smaller: R2 allows 64px where the 1440px line breaks at 68px; Task 1.4
  commits before the suite, says how a failure is handled and gives the
  notes command; Task 1.2 drops the lists' markers; the `AGENTS.md`
  sentence on the e2e suite and the public store IDs in `tasks.md` are
  listed under Left to the Mayor, the latter with the previous change's
  precedent.

Declined: none of the findings. One kept as it is: the hero stays at 68px,
the spike's measure, rather than 64px by default; the brief keeps the
fallback to 64px if the rendered line disagrees.

The build inputs' `status: approved` stands, since the Mayor's merge of the
branches is the approval, and their trace hashes were recomputed after this
round's edits.

## The revision's round

On 8 November 2026 the operator decided the plan's first recommendation: the
spec was revised so that every Pages claim states the declared contract, and
the `/pages` page joined part 1 (spec commit "Revise the Pages text to the
declared contract"). The plan followed: Task 1.1 asserts the new `/pages`,
Task 1.3 rewrites `src/marketing/docs/pages.md` and the mobile menu's WeForge
line and compares both Markdown files with the spec's fences, the expected
counts moved (9 marketing tests; 105 in the full suite, 91 passed), Task 2.2
reads the live `/pages`, and the inputs gained R7 (part 1) and R5 (part 2).

A fresh session, given only weforge-infra's `docs/operations.md` "WeForge
Pages", the declared-Pages design and the spec's revised `agents.md` and
`pages.md`, checked every claim, command, path and address. It found no
retired mechanism stated as working and every value (addresses, DNS records,
files, keys, rules, numbers) matching the guide.

Taken, and applied in the spec's revision:

- `/pages` no longer overstates `__Host-` cookies: a derived address suits a
  site that can lose its cookies, since another site can push them out.
- `agents.md`'s Pages line names the whole switch (`config.toml` and
  `pages.toml` with `enabled = true` on the default branch), its label rule
  points at `/pages` for the full rule, its domains need exactly one seed
  URL each, its delegate-namespace caveat is restored, and "no write
  request" reads "no public write request or publishing credential".
- Timing reads "allow one poll and the update's own time", and `/pages`
  names the status `git-pages is still updating`.
- Both documents say how to get `weforge status` (the `0.2.0-rc.1`
  installer) and what a missing status document means, and how a
  `pages.toml` without `enabled`, unparsable or with a non-boolean
  `enabled` turns the site off.
- `/pages` adds the screening of domains (the first four entries count;
  IDNA names), links under a label, certificates only once deployed and 405
  for other methods; "serves the tree as it is" became "serves the files at
  the root of the `pages` branch", and "the delegates' merge declares" became
  "the delegates' canonical head declares".

Declined: unifying the two documents' `<rid>` conventions. `agents.md` uses
`<rid>` with `rad:` throughout, as the spec set it for every service, and
`/pages` uses it without, as the page always has; each is defined where it
is used, and the status URL is right in both. The `rad id update` command
the reviewer could not verify from the two sources is today's text on
`main` (`30961f24`), which the spec kept before the revision, and stays.

The revised `pages.md` was built, rendered and tested in a scratch clone:
the `/pages` test passed with it and failed without it, and the checks
passed. The trace hashes were recomputed after the round.
