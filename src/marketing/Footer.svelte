<script lang="ts">
  import { currentSeed, routeToPath } from "@app/weforge/upstream";
  import { link } from "@app/marketing/link";

  import Mark from "@app/components/Mark.svelte";
  import Wordmark from "@app/components/Wordmark.svelte";

  import {
    aboutRoute,
    exploreRoute,
    gazetteUrl,
    pagesRoute,
    termsRoute,
  } from "./destinations";

  let explorePath: string;

  $: explorePath = routeToPath(exploreRoute($currentSeed));
</script>

<style>
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.25rem;
    margin-top: auto;
    padding: 2.5rem var(--marketing-inline-gap) 3.5rem;
    border-top: 1px solid var(--color-border-subtle);
    background: var(--color-surface-base);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .footer-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 1.75rem;
  }

  .footer .footer-links a {
    color: var(--color-text-secondary);
    font-weight: 500;
  }

  .footer .footer-links a:hover {
    color: var(--color-text-primary);
  }

  @media (max-width: 44rem) {
    .footer {
      flex-direction: column;
      align-items: flex-start;
      padding: 2rem var(--marketing-inline-gap) 2.5rem;
    }
  }
</style>

<footer class="footer">
  <span class="brand"><Mark size={20} /><Wordmark /></span>
  <nav class="footer-links txt-small" aria-label="Footer">
    <a href={routeToPath(aboutRoute)} use:link>About</a>
    <a href={explorePath} use:link>Explore</a>
    <a href={routeToPath(pagesRoute)} use:link>Pages</a>
    <a href={routeToPath(termsRoute)} use:link>Terms</a>
    <a href={gazetteUrl}>Gazette</a>
  </nav>
</footer>
