<script>
  import Meta from '@app/marketing/Meta.svelte';
</script>

<Meta title="WeForge Pages" description="WeForge Pages serves a repository's pages branch from the WeForge seed as a static site under its owner's domain." />

# WeForge Pages

<p class="lead">
WeForge Pages serves a static site from a repository on the WeForge seed,
under a domain its owner controls. It publishes the repository's canonical
<code>pages</code> branch, and every push to that branch is live within about
five minutes.
</p>

In the steps below, `<rid>` is the repository ID without its `rad:` prefix,
with its letters in their exact case, and `<domain>` is the site's domain.
The repository is public and on the WeForge seed.

## Publish a site

1. In the repository's working copy, make `pages` a canonical branch in its
   identity, then push the branch:

   ```sh
   rules='{"refs/heads/pages": {"allow": "delegates", "threshold": 1}}'
   rad id update --title "Configure pages canonical branch" --payload xyz.radicle.crefs rules "$rules"
   git push rad pages
   ```

   The command sets the whole rule set, so include any rules the identity
   already has in the same value. When the repository has several
   delegates, the update takes effect once enough of them accept it with
   `rad id accept`; push the branch after that. The seed then serves the
   branch at the top level of the clone URL. Check that it does:

   ```sh
   git ls-remote https://seed.weforge.build/<rid>.git refs/heads/pages
   ```

   The answer must list `refs/heads/pages`. A branch that exists only under
   a delegate's namespace is not the canonical branch Pages reads.

2. Set these DNS records for the domain:

   | Name | Type | Value |
   |---|---|---|
   | `_git-pages-repository.<domain>` | TXT | `https://seed.weforge.build/<rid>.git` |
   | `<domain>`, for an apex | A | `65.109.66.251` |
   | `<domain>`, for an apex | AAAA | `2a01:4f9:5a:434a::10` |
   | `<domain>`, for a subdomain | CNAME | `pages.weforge.build` |

   The TXT value is the clone URL exactly. A subdomain has its own TXT
   record: `www.example.org` needs one at
   `_git-pages-repository.www.example.org`.

3. Once the records resolve, send the first request over plain HTTP:

   ```sh
   url='https://seed.weforge.build/<rid>.git'
   curl --fail-with-body -X PUT -H 'Content-Type: application/x-www-form-urlencoded' --data "$url" http://<domain>/
   ```

   No certificate exists for the domain before its first site, so this
   request cannot use HTTPS. Pages checks the TXT record, clones the
   branch and serves it, and answers 200; the certificate is issued on the
   first HTTPS visit. A domain without the record is refused with 401.

After that, every push to the canonical `pages` branch is live within about
five minutes; nothing else is needed. The same request over HTTPS redeploys at
once at any time.

## Site files

Pages serves the tree of the branch as it is, with `index.html` at its root.
A `404.html`, `_redirects` and `_headers` work as
[git-pages documents](https://codeberg.org/git-pages/git-pages). A site is
limited to 128 MiB. Each domain serves one repository, from the domain's
root.

## Remove a site

The domain's owner removes a site with a `DELETE` request over HTTPS,
authorized by a `_git-pages-challenge` TXT record, as
[git-pages documents](https://codeberg.org/git-pages/git-pages). Afterwards,
remove the challenge record and the `_git-pages-repository` record: while
the repository record remains, anyone can publish the site again with the
first request above. Removing the TXT record or the branch alone leaves the
last published site serving. WeForge removes a site only at its owner's
request or as its [Terms](/terms) require.
