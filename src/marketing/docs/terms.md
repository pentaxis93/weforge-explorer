<script>
  import Meta from '@app/marketing/Meta.svelte';
</script>

<Meta title="Notice · WeForge" description="What weforge.build, its seed and the Gazette are, what of them is public, and what a visit sends and records." />

# Notice

*Updated December 26, 2026*

WeForge runs the Radicle seed at `seed.weforge.build`, which holds the
repositories of WeForge and of its operator's other projects; weforge.build,
which shows them; and the Gazette at `gazette.weforge.build`. This notice
covers those three, not WeForge Pages or `releases.weforge.build`. All three
come as they are, without warranty, and may change or stop.

## What is public

Everything on the seed is public: each repository's code, history, issues,
patches, reviews and comments, and the Radicle identity that signed each.
Other Radicle nodes may keep copies, which WeForge cannot recall or change.

## Who else your browser reaches

- **Gravatar**, on pages that show commits or tags, for pictures of the people
  who made them. It receives your IP address, your browser's details, and a
  hash of each person's email address.
- **Other sites**, for images in a repository's text.
- **Another seed**, if you choose one in Settings or open an address under
  `/nodes/` or `/seeds/` that names it. Your browser sends its requests for
  that seed's data straight to it, with your IP address; its operator is not
  WeForge.

Neither weforge.build nor the Gazette sets cookies or runs analytics. What
weforge.build stores, such as your theme, stays in your browser.

## What is recorded

Your web requests pass through a router that keeps no log and passes your IP
address to none of the servers behind it. Their web servers keep a log of
requests for about three months: the time, what was asked for, what your
browser sent with it and how it was answered, without your IP address. Their
errors go to each server's journal, and the seed's API may note requests in
the seed's journal, all without your IP address. Each journal is set to drop
entries after 14 days, or sooner when it is full. If you run a Radicle node
that connects to the seed, the seed may note its IP address there too.

## Contact

Write to contact@weforge.build.
