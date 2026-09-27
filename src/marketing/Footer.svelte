<script lang="ts">
  import { routeToPath } from "@app/lib/router";
  import { link } from "@app/marketing/link";

  import { aboutRoute, gazetteUrl, termsRoute } from "./destinations";
</script>

<style>
  .footer {
    padding: 4rem var(--marketing-inline-gap) 2rem;
    margin-top: auto;
    background: var(--color-surface-base);
  }

  .footer-links {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem 2rem;
  }

  .footer .footer-links a:not(.button):not(.product-link) {
    color: var(--color-text-tertiary);
    text-decoration: none;
  }

  .footer .footer-links a:hover:not(.button):not(.product-link) {
    color: var(--color-text-primary);
  }

  @media (max-width: 64rem) {
    .footer {
      padding: 2rem var(--marketing-inline-gap) 1.5rem;
    }
  }
</style>

<footer class="footer">
  <nav class="footer-links txt-medium-14" aria-label="Footer">
    <a href={routeToPath(aboutRoute)} use:link>About</a>
    <a href={routeToPath(termsRoute)} use:link>Terms</a>
    <a href="/agents.md">agents.md</a>
    <a href={gazetteUrl}>Gazette</a>
  </nav>
</footer>
