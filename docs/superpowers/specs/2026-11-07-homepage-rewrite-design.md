# The homepage rewrite: weforge.build says what WeForge is now

Date: 2026-11-07. Status: approved by the operator, 7 November 2026;
revised 8 November 2026 on the Mayor's finding, at the operator's word: the
Pages text states the declared contract and the `/pages` page joins part 1.
Home: `weforge-explorer`. Slug: `homepage-rewrite`.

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
- Every claim about Pages, in `agents.md` and on the `/pages` page, states
  the declared contract that runs.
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
- No change to the Terms page.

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

In `src/marketing/MobileNav.svelte`, the WeForge card's line "The software
forge, reimagined." becomes "An opinionated software factory, from idea to
delivery.", the page's headline. The Gazette card's line "An
open-source newspaper staffed by agents." becomes "WeForge's own newspaper.
It reports, writes and publishes on its own, every day." The About card's
line, "Why WeForge exists and why it runs on Radicle.", stays.

## agents.md

`public/agents.md` is rewritten whole. Its text follows. The "Start here"
steps and "Trust and identity" are today's text, kept word for word because
they are correct, except that step 2 names the `rid` field of the JSON
report. The Pages service line and "Publish a site" are rewritten to the
declared contract as weforge-infra's `docs/operations.md`, "WeForge Pages",
states it: the plain-HTTP `PUT` that today's text describes was retired on
30 October 2026, and every command, path and address in them is the
guide's. The file uses `<rid>` for the ID with `rad:`, `<bare-rid>` for it
without, and `<lowercase-bare-rid>` for the latter in lowercase. They are
reproduced here so that the file is specified in full.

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
   repository. To install it elsewhere, set `WEFORGE_INSTALL_DIR` for `sh`, for
   example: `curl -fsSL https://weforge.build/install.sh |
   WEFORGE_INSTALL_DIR=~/bin sh`. If the directory is not on `PATH`, the script
   prints the line to add; it never edits shell startup files. If `weforge` is
   not found in a fresh shell, run it as `~/.local/bin/weforge` (or from the
   directory the script named) or add that directory to `PATH`. It runs on
   x86_64 Linux, and on Windows in WSL2; ARM64 Linux and macOS builds are
   untested.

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
`zfDzx7HXQQjT1x9ue1iMyHsjydQy`; Git over HTTPS and a Pages domain's DNS
record take that form. `<lowercase-bare-rid>` is `<bare-rid>` in lowercase,
for example `zfdzx7hxqqjt1x9ue1imyhsjydqy`; a Pages site's WeForge address
takes that form.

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
  branch at `https://<lowercase-bare-rid>.weforge.page/`, and under a label
  and the project's own domains if it declares them, once its delegates
  commit `.weforge/config.toml` and a `.weforge/pages.toml` with `enabled =
  true` to the default branch. Publish a site below says how.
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

WeForge Pages serves a registered repository's canonical `pages` branch as a
static site. Publishing is a commit: the repository's delegates declare the
site in `.weforge/` on the default branch, and Pages deploys it at a following
poll. Pages polls every five minutes; allow one poll and the update's own time
for a new site, a push or a change to the declaration. `<bare-rid>` is the
repository ID without `rad:`, and `<lowercase-bare-rid>` the same in lowercase,
as above.

1. In the repository, keep the site's files at the root of the `pages`
   branch, make `pages` canonical and push it; with several delegates, push
   after they accept the update with `rad id accept`. Include any existing
   rules in the value, which replaces them; the default branch needs no
   rule:

   ```sh
   rules='{"refs/heads/pages": {"allow": "delegates", "threshold": 1}}'
   rad id update --title "Configure pages canonical branch" --payload xyz.radicle.crefs rules "$rules"
   git push rad pages
   git ls-remote https://seed.weforge.build/<bare-rid>.git refs/heads/pages
   ```

   The last command must list `refs/heads/pages`; a delegate's branch under
   its namespace alone is not the canonical branch Pages reads. A `pages`
   branch pushed before its rule was accepted needs one more pushed commit,
   such as `git commit --allow-empty` on `pages` followed by its push.

2. On the default branch, commit `.weforge/config.toml`:

   ```toml
   [forge]
   seed = "seed.weforge.build"
   ```

   and `.weforge/pages.toml`:

   ```toml
   enabled = true
   ```

   then push. Pages reads both files only at the canonical default head.
   After a poll and the update's own time, the site is served at
   `https://<lowercase-bare-rid>.weforge.page/`, with no DNS record.

3. To add a label and domains of your own, extend `pages.toml`:

   ```toml
   enabled = true
   label = "docs"
   domains = ["example.org", "www.example.org"]
   ```

   A granted label serves the same site at `https://<label>.weforge.page/`:
   one per repository, first come, first served, and only with a canonical
   `pages` branch; the rules for a valid label and the reserved labels are
   at https://weforge.build/pages. Up to four domains are served, none
   under `weforge.build` or `weforge.page`. For each domain, set in its DNS
   a TXT record `_git-pages-repository.<domain>` with the value
   `https://seed.weforge.build/<bare-rid>.git`, the ID's case kept, exactly
   one such URL per domain; and for an apex, A `65.109.66.251` and AAAA
   `2a01:4f9:5a:434a::10`, or for a subdomain, CNAME `pages.weforge.build.`.

Later pushes to the canonical `pages` branch deploy at a following poll. Set
`enabled = false` or remove `pages.toml` to turn the site off; a `pages.toml`
without `enabled` is off, and one that does not parse, or whose `enabled` is
not `true` or `false`, turns every site off, the derived address included.
There is no public write request or publishing credential.
`https://pages.weforge.build/status/<rid>.json` reports each name's state; a
missing document means the repository does not declare Pages or the declaration
was pushed after the last poll. `weforge status` reads it in the release
candidate `0.2.0-rc.1`, installed with the `install.sh` at
`https://weforge.build/releases/weforge/0.2.0-rc.1/`; the release `0.1.0` that
Start here installs does not carry it. The label rules, site files, limits and
cookies are at https://weforge.build/pages.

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

## The Pages page

`src/marketing/docs/pages.md`, the `/pages` page, is rewritten whole to the
same contract, from the same guide, so that a publisher reading
weforge.build learns what `agents.md` says: the canonical `pages` branch,
the two files in `.weforge/`, the derived address, a label, the
publisher's own domains with the records the guide asks for, the status
document, the limits and turning a site off. The retired first `PUT`, the
`DELETE` with its challenge record and the claim that a site exists only
under the owner's domain leave it. Its text follows, its `Meta` description
included, so that the page is specified in full.

````markdown
<script>
  import Meta from '@app/marketing/Meta.svelte';
</script>

<Meta title="WeForge Pages" description="WeForge Pages serves a repository's pages branch as a static site at a weforge.page address or under its own domain. Publishing is a commit." />

# WeForge Pages

<p class="lead">
WeForge Pages serves a static site from a repository on the WeForge seed, at
an address of its own under <code>weforge.page</code> and, if you choose, under
a label and domains of your own. Publishing is a commit: the repository's
delegates declare the site, and Pages deploys its canonical <code>pages</code>
branch.
</p>

The repository is public and registered with the WeForge seed. In the steps
below, `<rid>` is the repository ID without its `rad:` prefix, with its
letters in their exact case.

## Publish a site

1. Keep the site's files at the root of the `pages` branch. Make `pages` a
   canonical branch in the repository's identity, then push the branch:

   ```sh
   rules='{"refs/heads/pages": {"allow": "delegates", "threshold": 1}}'
   rad id update --title "Configure pages canonical branch" --payload xyz.radicle.crefs rules "$rules"
   git push rad pages
   ```

   The command sets the whole rule set, so include any rules the identity
   already has in the same value; the default branch needs no rule. When
   the repository has several delegates, the update takes effect once
   enough of them accept it with `rad id accept`; push the branch after
   that. A `pages` branch pushed before its rule was accepted needs one more
   pushed commit, such as `git commit --allow-empty` on `pages` followed by
   its push. Check that the seed serves the branch:

   ```sh
   git ls-remote https://seed.weforge.build/<rid>.git refs/heads/pages
   ```

   The answer must list `refs/heads/pages`. A branch that exists only under
   a delegate's namespace is not the canonical branch Pages reads.

2. On the repository's default branch, commit `.weforge/config.toml`, which
   names the repository's forge:

   ```toml
   [forge]
   seed = "seed.weforge.build"
   ```

   and beside it `.weforge/pages.toml`, which turns Pages on:

   ```toml
   enabled = true
   ```

   Push both branches. Pages reads the two files only at the canonical default
   head, so a patch proposes and the delegates' canonical head declares.

3. After a poll, the site is served at its derived address: the
   repository ID without `rad:`, in lowercase, under `weforge.page`. For
   example, `rad:zyT4ocmuv2yx1aT2B9CQVwtVoFzr` is served at
   `https://zyt4ocmuv2yx1at2b9cqvwtvofzr.weforge.page/`. This address needs
   no DNS record of yours.

Pages polls every five minutes. After a push to the canonical `pages` branch,
or a change to the declaration, allow one poll and the update's own time for
the site to change. While a site's first fetch runs, its status says
`git-pages is still updating`.

## Choose a label

Add one label beside `enabled = true` in `.weforge/pages.toml`:

```toml
enabled = true
label = "docs"
```

When it is granted, the site is also served at `https://docs.weforge.page/`.
A label is a second name for the same site, with no redirect between the two.
Relative links work under every name; an absolute link goes to the address you
wrote. Keep the derived address as the permanent one: it stays with the
repository when a label changes hands.

A label is one to sixty-three lowercase ASCII letters, digits or hyphens,
starts and ends with a letter or digit, contains no dot, and has no hyphens
in both its third and fourth positions. Pages trims whitespace and
lowercases it. Each repository may choose one label, and claiming a free
one needs a canonical `pages` branch. Labels are first come, first served;
a granted label stays with its repository while the declaration names it.
Remove or change the `label` line to release it. These labels are reserved:

```text
weforge seed pages registry explorer gazette docket
www api mail admin status ns1 ns2
localhost wpad autoconfig autodiscover mta-sts
```

## Use your own domains

Declare up to four domains in `.weforge/pages.toml`:

```toml
enabled = true
domains = ["example.org", "www.example.org"]
```

Neither `weforge.build` nor `weforge.page`, nor a name beneath either, may be
declared. Only the first four entries count, invalid or duplicate ones
included. Use host names, with ASCII (IDNA) names for internationalized
domains. Set these records in the domain's DNS:

| Name | Type | Value |
|---|---|---|
| `_git-pages-repository.<domain>` | TXT | `https://seed.weforge.build/<rid>.git` |
| `<domain>`, for an apex | A | `65.109.66.251` |
| `<domain>`, for an apex | AAAA | `2a01:4f9:5a:434a::10` |
| `<domain>`, for a subdomain, instead of A and AAAA | CNAME | `pages.weforge.build.` |

A subdomain has its own TXT record: `www.example.org` needs one at
`_git-pages-repository.www.example.org`, even when `www` is a CNAME. Publish
exactly one seed repository URL for each domain, keeping the repository ID's
case. The record must name a repository that declares the domain; if
several declare it, the one the record names publishes there.

## Check your status

Anyone can read a repository's Pages status at
`https://pages.weforge.build/status/rad:<rid>.json`: each derived address,
label and domain with its state, its `pages` commit and the reason for it.
`weforge status` reads it; it ships only in the release candidate `0.2.0-rc.1`,
installed with the `install.sh` at
`https://weforge.build/releases/weforge/0.2.0-rc.1/`, and the release `0.1.0`
does not carry it. A missing document means the repository does not declare
Pages, or the declaration was pushed after the last poll; allow one poll.

## Site files and limits

Pages serves the files at the root of the `pages` branch. A site is limited to
128 MiB. Sites are read over HTTPS with GET and HEAD, and other methods get
405; plain HTTP redirects to HTTPS. A site has a certificate only once it is
deployed. There is no public write request or publishing credential.

Each derived address is its own origin, but every address under `weforge.page`
belongs to one site for cookies: another derived site can set a cookie your
site receives. A derived address suits a site that sets no cookies, or one that
can lose them and keeps any it relies on under `__Host-` names: a site that
sets many cookies can push out another's, `__Host-` ones included. A site with
sign-in or other state it must keep should publish under its own domain.

## Turn a site off

Set `enabled = false`, or remove `.weforge/pages.toml`, on the default
branch. Removing `.weforge/config.toml` or the repository's registration
also removes its sites at the next poll, and removing a domain from
`domains` removes that domain alone. Removing a TXT record or the `pages`
branch alone keeps the last site serving: the declaration is the switch. A
`pages.toml` without `enabled` is off; one that does not parse, or whose
`enabled` is not `true` or `false`, turns every site off, the derived address
included.
````

## The parts

The change has two parts, in order.

**1. weforge-explorer**, the home. One patch on the branch
`homepage-rewrite` changes:

- `src/marketing/Home.svelte`: the copy and the layout above.
- `src/marketing/Meta.svelte`: the default description.
- `src/marketing/docs/about.md`: the description, the lead and the one
  paragraph.
- `src/marketing/MobileNav.svelte`: the WeForge and Gazette lines.
- `src/marketing/docs/pages.md`: the whole page.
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
  It also asserts that `/pages` renders its new text: its title, "WeForge
  Pages", is the product's name and does not change, so the test reads the
  heading only the new page has, "Choose a label". The About heading it
  asserts does not change. The test is a listed seam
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
`/about`, `/agents.md` and `/pages` with their new text, and the
description tag as specified; and the e2e marketing test passes on the merged commit.

## Conventions

- Public text names the change by its slug, `homepage-rewrite`; store IDs
  stay in the store.
- The copy's aspiration stays near what runs: the five stages describe the
  loop the city runs on WeForge's own changes today; the claims name only
  what exists; nothing is said of services that do not exist, of prices,
  or of the economy. The Pages text states the declared contract, since
  publishing became a commit and the plain-HTTP `PUT` was retired on
  30 October 2026.
- The change takes the open task for declared Pages' public parts in the
  city's scope, "The public parts for declared Pages": the Explorer's
  `/pages` and `agents.md`, written once here for the declared contract.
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
  and `docs/operations.md`, for the deploy path; `docs/operations.md`,
  "WeForge Pages", and the declared-Pages design and plan,
  `docs/superpowers/specs/2026-10-30-declared-pages-design.md` and
  `docs/superpowers/plans/2026-10-30-declared-pages.md`, for the Pages text.
- `https://weforge.page/`, which said on 8 November 2026 "Publishing is a
  commit: https://weforge.build/pages".
- The Gazette at <https://gazette.weforge.build>, as it stood on
  7 November 2026.
