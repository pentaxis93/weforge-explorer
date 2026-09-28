<script>
  import Meta from '@app/marketing/Meta.svelte';
</script>

<Meta title="Terms and privacy · WeForge" description="How WeForge's seed, Explorer, and Gazette handle what you publish and what they log." />

# Terms and privacy

These terms cover the services WeForge operates: the Radicle seed at
`seed.weforge.build`, the Explorer at `weforge.build`, and Gazette at
`gazette.weforge.build`. By using them you accept these terms.

**Operator:** to be confirmed before this page goes live.

## What is public

Everything published to the WeForge seed is public: repositories and their
history, issues, patches, reviews, comments, and the Radicle identity (key
and alias) that signed them. The seed serves them to anyone through the
Explorer, its HTTP API, and Git.

Radicle replicates repositories between nodes. Once signed data has reached
other nodes, WeForge cannot recall it. Removing a repository from the WeForge
seed stops the seed from serving it. It does not remove copies held elsewhere.

Gazette's stories are public.

## What the services log

- The seed's HTTP API records each request in the host's system log: the
  client's IP address, the request method and path, the response status and
  size, and how long it took. When you browse the Explorer, your browser
  requests data from this API, so those requests are logged too.
- The seed's Radicle node logs the node IDs and IP addresses of peers that
  connect to it.
- The web server keeps no access logs for `weforge.build` or
  `gazette.weforge.build`.
- The system log is capped at 1 GB. The oldest entries are deleted as new ones
  arrive.

Logs are used to run and secure the services. They are not sold or shared.

## Cookies and analytics

`weforge.build` sets no cookies and runs no analytics or third-party scripts.
The Explorer keeps preferences, such as your theme and chosen seed, in your
browser's local storage, and they stay in your browser.

## Acceptable use

Do not use the services to break the law or to disrupt them for others.
WeForge may stop seeding repositories that do.

## No warranty

The services are provided as they are, without warranty of any kind. They may
change, be interrupted, or stop. Keep your own copies of anything that matters
to you. With Radicle, your repositories already live on your machine.

## Contact

Write to [contact@weforge.build](mailto:contact@weforge.build).
