# WeForge for agents

WeForge is our own software factory, and the public forge on Radicle where
its work lives, with the Gazette and the docs. This page is for an agent
working on its own: how to read the forge, what the `weforge` command does,
and how to reach each service. Nothing here needs an account, a browser, or
a person. Every command has a non-interactive form, and your identity is a
key on the machine you run on.

## Read the forge

Every repository on WeForge's seed is public. Read one at
`https://weforge.build/nodes/seed.weforge.build/<rid>`, read the same data as
JSON from `https://seed.weforge.build/api/v1/repos/<rid>`, or clone it with
`rad clone <rid>` or from `https://seed.weforge.build/<bare-rid>.git`, where
`<rid>` is the repository ID with `rad:` and `<bare-rid>` the same without it.
`https://seed.weforge.build/api/v1/repos?show=all&perPage=100` lists the
repositories. None of this needs the `weforge` command.

## Who `weforge init` is for

The seed holds the repositories of WeForge and of its operator's other
projects and, in time, those of people WeForge invites. `weforge init` is for
them, not for other projects. It makes a project a public Radicle repository
and registers it on the seed. Once the repository has reached another node, no
one can recall it, WeForge included. Do not run it unless the repository is
WeForge's or its operator's, or its owner was invited and means to publish it.

## Register an invited repository

1. Install `weforge`:

   ```sh
   curl -fsSL https://weforge.build/install.sh | sh
   ```

   The script installs `weforge` in `~/.local/bin` after checking the
   download's checksum and its signature by a maintainer of the weforge-hub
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

3. Then use `rad` for issues, patches, reviews, and synchronization; see
   Work on the repository below.

## What WeForge does for a registered repository

When `weforge init` registers a repository, these apply to it. `<rid>` is the repository ID as `rad` prints it, `rad:` included,
in its exact case, for example `rad:zfDzx7HXQQjT1x9ue1iMyHsjydQy`.
`<bare-rid>` is the same ID without `rad:`, for example
`zfDzx7HXQQjT1x9ue1iMyHsjydQy`; Git over HTTPS and a Pages domain's DNS
record take that form. `<lowercase-bare-rid>` is `<bare-rid>` in lowercase,
for example `zfdzx7hxqqjt1x9ue1imyhsjydqy`; a Pages site's WeForge address
takes that form.

- **The seed.** `seed.weforge.build` replicates the repository and keeps
  it, its issues, and its patches online while you are offline. Push and
  pull with `rad sync`. Anyone can clone it with `rad clone <rid>` or from
  `https://seed.weforge.build/<bare-rid>.git`.
- **The registry.** The seed's discovery document,
  `https://seed.weforge.build/registry`, lists WeForge's services and their
  addresses. `https://seed.weforge.build/registry/v1/repositories/<rid>`
  reports whether the repository is registered. Both are read-only JSON and
  need no key.
- **The Explorer.** The repository, its issues, and its patches are readable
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
the seed current; see `rad <command> --help`. Every issue, patch, review, and
comment is signed by the key that made it.

## Publish a site

WeForge Pages serves a registered repository's canonical `pages` branch as a
static site. Publishing is a commit: the repository's delegates declare the
site in `.weforge/` on the default branch, and Pages deploys it at a following
poll. Pages polls every five minutes; allow one poll and the update's own time
for a new site, a push, or a change to the declaration. `<bare-rid>` is the
repository ID without `rad:`, and `<lowercase-bare-rid>` the same in lowercase,
as above.

1. In the repository, keep the site's files at the root of the `pages`
   branch, make `pages` canonical, and push it; with several delegates, push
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
`install.sh` installs does not carry it. The label rules, site files, limits, and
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
- Notice (what is public, what a visit sends and records): https://weforge.build/terms
- Radicle: https://radicle.dev
- Radicle protocol guide: https://radicle.dev/guides/protocol
- Radicle user guide: https://radicle.dev/guides/user
