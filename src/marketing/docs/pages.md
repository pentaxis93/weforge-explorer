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

A label is one to sixty-three lowercase ASCII letters, digits, or hyphens,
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
label, and domain with its state, its `pages` commit, and the reason for it.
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
