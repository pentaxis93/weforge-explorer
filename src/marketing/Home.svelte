<script lang="ts">
  import { currentSeed, routeToPath } from "@app/weforge/upstream";

  import { exploreRoute, factoryPath, gazetteUrl } from "./destinations";
  import { link } from "./link";

  import Credits from "./Credits.svelte";
  import GazetteStories from "./GazetteStories.svelte";
  import Meta from "./Meta.svelte";
  import Path from "./Path.svelte";
  import RepoGrid from "./RepoGrid.svelte";
  import SectionHead from "./SectionHead.svelte";
  import SiteStats from "./SiteStats.svelte";
  import WhyRadicle from "./WhyRadicle.svelte";

  let explorePath: string;

  $: explorePath = routeToPath(exploreRoute($currentSeed));
</script>

<style>
  .page-container.home {
    padding: 0;
  }

  .hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 5.5rem var(--marketing-inline-gap) 4.5rem;
    text-align: center;
  }

  h1 {
    max-width: 72rem;
    color: var(--color-text-primary);
  }

  .factory {
    color: inherit;
    font-weight: inherit;
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, currentColor 40%, transparent);
    text-decoration-thickness: 0.06em;
    text-underline-offset: 0.1em;
  }

  .factory:hover,
  .factory:focus-visible {
    text-decoration-color: currentColor;
  }

  .line-two {
    display: block;
    color: var(--color-text-brand);
  }

  .intro {
    max-width: 36em;
    margin: 1.75rem 0 2.75rem;
    color: var(--color-text-tertiary);
  }

  .hero .intro {
    text-wrap: balance;
  }

  .hero-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem 2rem;
  }

  .hero-links a {
    padding-bottom: 2px;
    border-bottom: 1px solid var(--color-border-strong);
    color: var(--color-text-primary);
    font: var(--txt-body);
    font-weight: 500;
  }

  .hero-links a:hover {
    border-color: var(--color-text-primary);
  }

  .section {
    padding: 6rem var(--marketing-inline-gap);
    border-top: 1px solid var(--color-border-subtle);
  }

  @media (max-width: 44rem) {
    .hero {
      padding: 3rem var(--marketing-inline-gap);
    }

    .line-two {
      display: inline;
    }

    .intro {
      margin: 1.25rem 0 2rem;
    }

    .section {
      padding: 3.5rem var(--marketing-inline-gap);
    }
  }
</style>

<Meta title="WeForge" />

<div class="page-container home">
  <section class="hero">
    <!-- The link and its comma touch, so that no space renders before the comma. -->
    <!-- prettier-ignore -->
    <h1 class="txt-hero">
      Our own <a class="factory" href={factoryPath} use:link>software factory</a>,
      <span class="line-two">and the forge where its work lives.</span>
    </h1>
    <p class="intro txt-lead">
      Coding agents on Gas City take each change from design to verified
      delivery. Its code, issues, patches, and reviews are kept here in public,
      on Radicle, and the Gazette reports on the work every day.
    </p>
    <nav class="hero-links" aria-label="The forge">
      <a href={explorePath} use:link>Explore the forge →</a>
      <a href={gazetteUrl}>Read the Gazette ↗</a>
    </nav>
    <SiteStats />
  </section>

  <section class="section">
    <Path />
  </section>

  <section class="section">
    <Credits />
  </section>

  <section class="section">
    <SectionHead
      title="On the forge"
      lead="Our repositories on Radicle. Read their code, issues, patches, and reviews.">
      <a class="section-link" href={explorePath} use:link>
        Explore the forge →
      </a>
    </SectionHead>
    <RepoGrid />
  </section>

  <section class="section">
    <SectionHead
      title="From the Gazette"
      lead="WeForge’s own newspaper. It reports, writes, and publishes on its own, every day.">
      <a class="section-link" href={gazetteUrl}>Read the Gazette ↗</a>
    </SectionHead>
    <GazetteStories />
  </section>

  <section class="section">
    <WhyRadicle />
  </section>
</div>
