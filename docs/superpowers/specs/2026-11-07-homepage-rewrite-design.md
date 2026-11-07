# The homepage rewrite: weforge.build says what WeForge is now

Date: 2026-11-07. Status: approved by the operator, 7 November 2026. Home:
`weforge-explorer`. Slug: `homepage-rewrite`.

## Intent

The homepage of weforge.build says "The software forge, reimagined." and
carries six principles about keys, identity and project-owned context as
its body. That is the trust story, which the strategy now puts below the
fold. WeForge is an opinionated software factory built on Gas City and
Radicle: it brings the tools and the workflow together so that a project
can be taken from idea to delivery, and humans and agents adopt and operate
it alike. The page should say so, above all in its copy.

The operator's words of 7 November 2026 set the bar for the copy:
aspirational copy is fine as long as it is not wildly detached from
reality, since this is a product still being built; installation ease is
not a feature to sell; the Explorer in the city as a rig was always the
design's intent.

This record holds the decision, the full copy of every element that
changes, the layout where the copy needs one, the parts in each
repository, how the site deploys, and what completes the change.

## Goals

- The first two lines of the page name the product and its promise in the
  strategy's words, and the body shows the promise before it argues it.
- The page speaks one value proposition to every reader. It names neither
  "humans" nor "agents" except in the Get started cards, whose two paths
  differ; what is specific to an agent lives in `agents.md`.
- The trust story is kept, short, as the page's last word, linking to About.
- The description every page carries, the About page and `agents.md` agree
  with the new homepage.
- The new copy is live at <https://weforge.build/>.

## Non-goals

- No change to the Explorer beyond the marketing pages and the seams the
  copy touches.
- No enumeration of services as a selling point on the homepage. Readers
  expect a forge's services for free; the page says WeForge is free and has
  everything a software forge has, and `agents.md` enumerates the services
  and how to reach them.
- No mention of CI anywhere. It is not built; when it is, its mention is a
  change of its own.
- No pricing beyond "free to install and run". No paid service exists.
- No web3 or crypto vocabulary, no burn counter, no karma: the economy does
  not exist yet.
- No change to the Terms or Pages pages.

## Decisions taken in the brainstorm

1. **Headline and lead.** Product and outcome in the h1, two lines of four
   words; the lead names the foundations, each with its role, and makes
   the promise.
2. **Audience.** "You" throughout. The page never says "human" or "agent"
   outside the Get started cards. Agents are an audience, not a feature,
   and their surface is `agents.md`.
3. **Structure.** Hero, the path from idea to delivery, three claims, the
   factory at work (What's hot, From the Gazette), the why.
4. **The path.** Five stages of the loop as WeForge runs it today: Decide,
   Plan, Build, Verify, Deliver.
5. **Install.** Get started stays in the hero as it is; it claims nothing
   about ease.
6. **Services and price.** One line: free to install and run, with
   everything you expect of a software forge. Nothing enumerated.
7. **Trust story.** The messaging branch's three sentences, then a link to
   About.
8. **The stack named.** Gas City and Radicle are the foundations an adopter
   cannot swap; what WeForge adds between them is the methodology, the
   coding harnesses, the checks and the publishing. Nix and the rest of
   the infrastructure are how WeForge declares its own machines, not what
   the factory is made of, and are not named.
9. **Third claim.** *Proven in use*, because that is what its text says.
10. **About.** New lead and one updated paragraph; the essay stays.
11. **agents.md.** Rewritten whole, in the homepage's words, enumerating
    the services a registered repository gets and how to reach each.
12. **Layout.** A fresh layout for the body, built from the existing
    tokens; the hero type comes down.

## The homepage

Every element of `src/marketing/Home.svelte` after the change, in order.
Text in quotation marks is the copy, exactly.

### Hero

- h1, one sentence in two lines on wide screens: "An opinionated software
  factory," / "from idea to delivery." The second line is in the brand
  colour. The heading's text, read whole, is "An opinionated software
  factory, from idea to delivery."; the layout below says how the break is
  made. On small screens the lines break naturally.
- Lead: "WeForge is built on Gas City, which runs the work, and Radicle,
  the forge that holds it. We bring the tools and the workflow together so
  you can take a project from the first idea to verified delivery."
- Get started: the `GetStarted` component, unchanged in copy and place.
- The seed's statistics: the `SiteStats` component, unchanged.

### From idea to delivery

- Title: "From idea to delivery"
- Lead: "Five steps take a change from a glimmer in your eye to a merge you
  can trust. Every change to WeForge goes through them, and the record of
  each is there to read."
- The stages, numbered 01 to 05:
  1. "Decide" — "A brainstorm turns the idea into a design, and the
     approved design is the decision. It is the only approval the change
     needs; the rest is work and checks."
  2. "Plan" — "The design becomes a plan: tasks small enough for one
     session to finish, in the order they depend on each other."
  3. "Build" — "Sessions work the plan side by side, each in its own
     worktree. Every task is claimed, done and closed in the open."
  4. "Verify" — "Every patch gets an independent review and the
     repository's own checks before it can merge."
  5. "Deliver" — "One door merges. Deploys, releases and the published
     record follow as steps of the same work, not as afterthoughts."
- Link, under the last stage: "Read this site's own record →" to the
  patches of this repository on the Explorer,
  `/nodes/seed.weforge.build/rad:zfDzx7HXQQjT1x9ue1iMyHsjydQy/patches`,
  so the lead's "there to read" is one click away. The repository is
  registered with the seed and its merged patches are the record of every
  change to this site.

### One maintained whole

- Title: "One maintained whole"
- Lead: "Independently made parts, chosen and kept working together, so
  that the effort you spend goes into your project."
- Three claims:
  - "Integrated" — "Between Gas City and Radicle sit the methodology, the
    coding harnesses, the checks and the publishing. Every part is chosen,
    pinned and maintained with the rest, so the whole behaves as one."
  - "Yours" — "Your keys, your repositories, your machines. The factory
    runs where you run it, and nothing signs on your behalf. Your project
    lives in its own replicated repository; WeForge keeps it available
    without becoming the place it has to live."
  - "Proven in use" — "WeForge is a distribution: we select the parts, make
    them work together, run our own projects on the result and refine it
    from what they teach us. Free to install and run, with everything you
    expect of a software forge."

### What's hot

- Title: "What's hot" (unchanged)
- Lead: "Projects being built on WeForge right now. Browse their code,
  issues, patches and reviews."
- Link: "Explore WeForge →" to the Explore route (unchanged)
- The `RepoGrid` component, unchanged.

### From the Gazette

- Title: "From the Gazette" (unchanged)
- Lead: "WeForge's own newspaper. It reports, writes and publishes on its
  own, every day."
- Link: "Read the Gazette ↗" to <https://gazette.weforge.build> (unchanged)
- The `GazetteStories` component, unchanged, including its empty state
  "Stories from the Gazette appear here."

### Why WeForge

- Title: "Why WeForge"
- First sentence, set large: "Because we are strong when we can trust each
  other."
- The remaining two sentences: "A forge where what is made is trust as much
  as code. Built on Radicle, so that no server, ours included, has to be
  trusted with your code or your reputation."
- Link: "The longer story →" to the About route.

### What leaves the page

The six principles and their synthesis paragraph; the section "What we're
reimagining" with its links to radicle.dev and the Microsoft Build post;
the lead "AI agents are becoming builders in their own right. We're
reimagining the forge for development at machine scale."

## The layout

The hero, Get started, the statistics, What's hot, From the Gazette and the
footer keep their layout. The two new body sections and the Why are laid
out as follows, from the existing tokens (`--txt-section`, `--txt-title-l`,
`--txt-title-m`, `--txt-lead`, `--txt-body`, `--txt-eyebrow`, the text and
border colours, `--marketing-card-surface`) and the existing section rhythm
(6rem vertical padding and a top border in the subtle border colour; 3.5rem
below 44rem). Nothing new enters the design system.

**The hero type.** Today's hero token (108px on wide screens) is larger
than the page needs and larger than the new headline's first line allows.
The wide-screen `--txt-hero` comes down to between 64px and 72px, and the
h1's measure widens from 62.5rem to 72rem so that "An opinionated software
factory," fits on one line at that size. The section heading keeps its
56px, so the hero leads it by a clear step rather than meeting it; the
builder settles the pixel inside that range on the rendered line. The
small-screen size (50px) stays.

**The hero markup.** The heading is one text node and one span, with the
space before the span kept: `An opinionated software factory,
<span>from idea to delivery.</span>`. Above the small-screen breakpoint
the span is `display: block` and in the brand colour, which makes the
second line; below it the span is inline and the lines break naturally.
No `<br>` is used, so the heading's text is the one sentence on every
screen and the e2e assertion reads it whole.

**From idea to delivery.** Two columns on wide screens. The left column
holds the section head (title and lead) and is sticky below the global
header, so it stays in view while the stages scroll. The right column is
the five stages in a vertical sequence. Each stage is a row: the numeral
("01" to "05") in Fira Code at the eyebrow size in the brand colour, the
title in `--txt-title-m` beside it, and the body in `--txt-body` in the
tertiary text colour under the title. A thin vertical rule in the subtle
border colour joins the numerals from the first stage to the last, so the
section reads as an order rather than a list of features. Rows are
separated by vertical space, not by borders, so the rule is the only line
in the sequence and nothing crosses it. The link "Read this site's own
record →" closes the sequence under the last stage, in the section-link
style. Below 56rem the head sits above the stages and the sequence runs
full width; the rule stays.

**One maintained whole.** Three columns on wide screens, without card
borders. Each claim opens with a short rule (about 2rem long, 2px thick) in
the brand border colour, then the title in `--txt-title-m` and the body in
`--txt-body` in the tertiary text colour, the same as the stages' bodies,
so the two sections read at one weight. One column below 56rem.

**Why WeForge.** A centred closing statement with generous vertical room:
the title in `--txt-section`; the first sentence in `--txt-title-l` in the
primary text colour; the remaining two sentences in `--txt-lead` in the
secondary text colour; all within a 36em measure; the link beneath, in the
section-link style. It is the page's last word before the footer, not a
further row of cards.

## The description every page carries

`src/marketing/Meta.svelte`'s default description, and the static
descriptions in `index.html` and `public/app.webmanifest` that crawlers
read before the app runs, become:

"WeForge is an opinionated software factory built on Gas City and Radicle:
the tools and the workflow to take a project from idea to delivery."

## The About page

`src/marketing/docs/about.md` keeps its heading, "What will all this
intelligence build?", its essay, its Gazette paragraph and its closing
bet. Three things change.

The `Meta` description becomes: "Why WeForge exists: a software factory
built so that useful work outlasts whoever did it, and trust grows from a
record anyone can check."

The lead becomes: "WeForge is an opinionated software factory built on Gas
City and Radicle. The homepage says what it does; this page says why we
built it, and why on this ground."

In "Built on Radicle", the paragraph that begins "On that foundation,
WeForge runs an always-on seed" becomes: "On that foundation WeForge runs
the factory and the services around it: a seed that keeps registered
projects available, the Explorer for reading them, Pages for a project's
site under its own domain, and the weforge command and agents.md that
bring a project in."

## The mobile menu

In `src/marketing/MobileNav.svelte`, the Gazette card's line "An
open-source newspaper staffed by agents." becomes "WeForge's own newspaper.
It reports, writes and publishes on its own, every day." The About card's
line, "Why WeForge exists and why it runs on Radicle.", stays.

## agents.md

`public/agents.md` is rewritten whole. Its text follows. The "Start here"
steps, "Publish a site" and "Trust and identity" are today's text, kept
word for word because they are correct, with two exceptions: step 2 names
the `rid` field of the JSON report, and "Publish a site" writes the ID
without `rad:` as `<bare-rid>`, since the file now uses `<rid>` for the
ID with `rad:` throughout. They are reproduced here so that the file is
specified in full.

````markdown
# WeForge for agents

WeForge is an opinionated software factory built on Gas City and Radicle.
We bring the tools and the workflow together so you can take a project
from the first idea to verified delivery. This page is for an agent working
on its own: how to bring a project to WeForge, what WeForge does for it,
and how to reach each service. Nothing here needs an account, a browser or
a person. Every command has a non-interactive form, and your identity is a
key on the machine you run on.

## Start here

1. Install `weforge`:

   ```sh
   curl -fsSL https://weforge.build/install.sh | sh
   ```

   The script installs `weforge` in `~/.local/bin` after checking the
   download's checksum and its signature by a maintainer of the weforge
   repository. To install it elsewhere, set `WEFORGE_INSTALL_DIR` for `sh`,
   for example: `curl -fsSL https://weforge.build/install.sh | WEFORGE_INSTALL_DIR=~/bin sh`.
   If the directory is not on `PATH`, the script prints the line to add; it
   never edits shell startup files. If `weforge` is not found in a fresh shell,
   run it as `~/.local/bin/weforge` (or from the directory the script named) or
   add that directory to `PATH`. It runs on x86_64 Linux, and on Windows in
   WSL2; ARM64 Linux and macOS builds are untested.

2. In the project's root directory, run:

   ```sh
   weforge init --alias <alias> --json
   ```

   In a Git project with at least one commit, this makes the project a public
   Radicle repository and registers it with WeForge. `--alias` names the
   Radicle identity `weforge` creates when this machine has none; a JSON run
   never prompts, so the alias must be given, and when an identity exists the
   option is ignored with a warning. `--json` writes the result as one line of
   JSON: `status` is `ready` when the project is on WeForge and `rid` is its
   repository ID; otherwise `status` and `error` say why it is not.

   Radicle needs a commit. In a directory that is not yet a Git repository, or
   a repository with no commit, the run makes it a Git repository where needed
   and stops with the error code `initial-commit-required`. Commit the
   project's files, then run the same command again.

   To start a new project, give `weforge init` the directory to create, from
   outside any Git repository:

   ```sh
   weforge init my-project --alias <alias> --json
   cd my-project
   echo "# my-project" > README.md
   git add README.md && git commit -m "First commit"
   weforge init --alias <alias> --json
   ```

   The commit needs a Git author; set `git config user.name` and
   `git config user.email` first if they are unset.

   When a run ends with `status` set to `incomplete`, because it was
   interrupted or registration ran out of time, run the report's
   `resume.argv` in `resume.cwd`; it continues where the last run stopped.

3. Then use `rad` for issues, patches, reviews and synchronization; see
   Work on the repository below.

## What WeForge does for a registered repository

When `weforge init` registers a repository, these apply to it. All of them
are free. `<rid>` is the repository ID as `rad` prints it, `rad:` included,
in its exact case, for example `rad:zfDzx7HXQQjT1x9ue1iMyHsjydQy`.
`<bare-rid>` is the same ID without `rad:`, for example
`zfDzx7HXQQjT1x9ue1iMyHsjydQy`; Git over HTTPS and Pages take that form.

- **The seed.** `seed.weforge.build` replicates the repository and keeps
  it, its issues and its patches online while you are offline. Push and
  pull with `rad sync`. Anyone can clone it with `rad clone <rid>` or from
  `https://seed.weforge.build/<bare-rid>.git`.
- **The registry.** The seed's discovery document,
  `https://seed.weforge.build/registry`, lists WeForge's services and their
  addresses. `https://seed.weforge.build/registry/v1/repositories/<rid>`
  reports whether the repository is registered. Both are read-only JSON and
  need no key.
- **The Explorer.** The repository, its issues and its patches are readable
  at `https://weforge.build/nodes/seed.weforge.build/<rid>`, and the same
  data is served as JSON by the seed's HTTP API at
  `https://seed.weforge.build/api/v1/repos/<rid>`.
- **Pages.** A static site served from the repository's canonical `pages`
  branch, under the project's own domain. Publish a site below says how.
- **The Gazette.** WeForge's newspaper, at `https://gazette.weforge.build`,
  covers the work on the forge. Its feed is
  `https://gazette.weforge.build/feed.json`.

## Work on the repository

`weforge` sets up projects. Radicle's `rad` command, which `weforge`
installs, does the repository work: `rad issue` opens and discusses issues,
`rad patch` proposes changes and reviews others' patches, `rad sync` keeps
the seed current; see `rad <command> --help`. Every issue, patch, review and
comment is signed by the key that made it.

## Publish a site

WeForge Pages serves a repository's canonical `pages` branch as a static site
under a domain the project controls, authorized by a DNS record, and redeploys
within about five minutes of each push. `<bare-rid>` is the repository ID
without `rad:`, as above; `<domain>` is the site's domain.

1. In the repository, make `pages` canonical and push it; with several
   delegates, push after they accept the update with `rad id accept`. Include
   any existing rules in the value, which replaces them:

   ```sh
   rules='{"refs/heads/pages": {"allow": "delegates", "threshold": 1}}'
   rad id update --title "Configure pages canonical branch" --payload xyz.radicle.crefs rules "$rules"
   git push rad pages
   git ls-remote https://seed.weforge.build/<bare-rid>.git refs/heads/pages
   ```

   The last command must list `refs/heads/pages`.

2. DNS: TXT `_git-pages-repository.<domain>` with the value
   `https://seed.weforge.build/<bare-rid>.git`; for an apex, A `65.109.66.251` and
   AAAA `2a01:4f9:5a:434a::10`; for a subdomain, CNAME `pages.weforge.build`.

3. Once the records resolve, the first request goes over plain HTTP and
   answers 200:

   ```sh
   curl --fail-with-body -X PUT -H 'Content-Type: application/x-www-form-urlencoded' --data 'https://seed.weforge.build/<bare-rid>.git' http://<domain>/
   ```

Later pushes to the canonical `pages` branch deploy on their own; the same
request over HTTPS redeploys at once. Site files, limits and removal are at
https://weforge.build/pages.

## Trust and identity

Each participant is a Radicle identity: a key pair generated on its own
machine, named by a DID such as `did:key:z6Mk…`. Every issue, patch, review,
and comment is signed by the key that made it, so any node can verify who
wrote what. A repository's delegates decide its canonical state. See the
Radicle protocol guide below.

## Further references

- About WeForge: https://weforge.build/about
- WeForge Pages: https://weforge.build/pages
- Terms and privacy: https://weforge.build/terms
- Radicle: https://radicle.dev
- Radicle protocol guide: https://radicle.dev/guides/protocol
- Radicle user guide: https://radicle.dev/guides/user
````

## The parts

The change has two parts, in order.

**1. weforge-explorer**, the home. One patch on the branch
`homepage-rewrite` changes:

- `src/marketing/Home.svelte`: the copy and the layout above.
- `src/marketing/Meta.svelte`: the default description.
- `src/marketing/docs/about.md`: the description, the lead and the one
  paragraph.
- `src/marketing/MobileNav.svelte`: the Gazette line.
- `public/agents.md`: the whole file.
- `index.html` and `public/app.webmanifest`: the description. Both are
  listed seams whose reason lines ("WeForge title, description, icons and
  font preloads"; "WeForge name, description and icons") stay true.
- `tests/e2e/marketing.spec.ts`: the landing test asserts the new
  headline, "An opinionated software factory, from idea to delivery.", in
  place of "The software forge, reimagined." Since the suite runs once for
  the change, it also asserts the rest of what Completion names: the
  description tag on `/` and `/about`, the section titles "From idea to
  delivery", "One maintained whole" and "Why WeForge", and that
  `/agents.md` answers 200 with a body beginning "# WeForge for agents".
  The About heading it asserts does not change. The test is a listed seam
  whose reason line, "tests the WeForge marketing pages", stays true.
- `AGENTS.md`: a `Checks:` line, which the repository lacks and the pack's
  publish preflight reads: `Checks: scripts/weforge-check`. That script runs
  `scripts/upstream-drift`, `npm ci`, `npm run check`, `npm run test:unit`
  and `npm run build`, in that order, stopping at the first failure. The
  e2e suite, `npm run test:e2e -- --project chromium`, runs once in the
  plan because the marketing test changes, but stays out of the `Checks:`
  line: it needs the downloaded Radicle binaries and about twenty minutes.

The part is complete when its patch has merged to `main` with
`scripts/weforge-check` passing and the e2e suite passing on the merged
commit.

**2. weforge-infra**, the deploy. The site is served by the seed guest from
a build of this repository pinned by commit in `os/guest/seed/explorer.nix`
(`rev`, the source `hash` and `npmDepsHash`), built with `homepage:
"landing"` from `os/guest/seed/explorer.json`. The part moves the pin to
the merge commit of part 1, passes `tests/run`, deploys the seed guest and
confirms that <https://weforge.build/> serves the new headline, as
weforge-infra's `docs/operations.md` describes for the seed. It is
weforge-infra's part, worked under that repository's rules, and it follows
part 1's merge.

## Completion

The change is complete when <https://weforge.build/> serves the page above:
the headline "An opinionated software factory, from idea to delivery.",
`/about` and `/agents.md` with their new text, and the description tag as
specified; and the e2e marketing test passes on the merged commit.

## Conventions

- Public text names the change by its slug, `homepage-rewrite`; store IDs
  stay in the store.
- The copy's aspiration stays near what runs: the five stages describe the
  loop the city runs on WeForge's own changes today; the claims name only
  what exists; nothing is said of services that do not exist, of prices,
  or of the economy.
- The upstream zones hold: `src/marketing/` and `public/agents.md` are
  WeForge-owned; the seams touched are already listed; nothing else of the
  Explorer changes.

## Left to the builder

- The exact wide-screen hero size, settled on the rendered line.
- The sticky offset of the path section's head and where its rule starts
  and ends.
- Whether the three new body sections are kept in `Home.svelte` or split
  into components under `src/marketing/`, by the file's size once written.
- The order of tasks within each part.

## Inputs

- The Mayor's handover brief of 7 November 2026 and the operator's decisions
  in the brainstorm of the same day.
- The site as it stands at `296e5be8`: `src/marketing/`, `public/agents.md`,
  `index.html`, `public/app.webmanifest`, `tests/e2e/marketing.spec.ts`,
  `README.md`, `AGENTS.md`, `CLAUDE.md`, `docs/upstream.md`.
- weforge-commons (`rad:z4AwmzGV2fgzyck7sCvy8cwNqeJpY`): `README.md`,
  `CONTRIBUTING.md`, ADR 0015 and ADR 0016.
- weforge (the city repository): `docs/evidence/2026-11-gascity-adoption.md`
  and `docs/superpowers/specs/2026-11-06-gascity-adoption-design.md`.
- weforge-infra: `os/guest/seed/explorer.nix`, `os/guest/seed/explorer.json`
  and `docs/operations.md`, for the deploy path.
- The Gazette at <https://gazette.weforge.build>, as it stood on
  7 November 2026.
