<script lang="ts">
  import { routeToPath } from "@app/lib/router";
  import { determineSeed, selectedSeed } from "@app/views/nodes/SeedSelector";

  import { exploreRoute, gazetteUrl } from "./destinations";
  import { link } from "./link";

  import GazetteStory from "./GazetteStory.svelte";
  import GetStarted from "./GetStarted.svelte";
  import Meta from "./Meta.svelte";
  import RepoGrid from "./RepoGrid.svelte";
  import SectionHead from "./SectionHead.svelte";
  import SiteStats from "./SiteStats.svelte";

  let explorePath: string;

  $: explorePath = routeToPath(exploreRoute($selectedSeed ?? determineSeed()));

  const decisions = [
    {
      title: "The project is the center",
      body: "A project is more than its source code. Its issues, patches, reviews and decisions travel with the repository rather than belonging to the service that happens to host it.",
    },
    {
      title: "Identity without an account",
      body: "Identity begins with a cryptographic key you hold yourself. Participants sign their own work instead of depending on an account controlled by a central platform.",
    },
    {
      title: "Peer to peer by design",
      body: "A project does not need one canonical home. Repositories can be replicated between peers and kept available by seeds such as WeForge’s own.",
    },
    {
      title: "Trust earned through work",
      body: "Signed actions create a history. Contributions, reviews and relationships can become the basis for trust without requiring participants to reveal a real-world identity.",
    },
    {
      title: "Workflows belong to the project",
      body: "Issues and patches are only the beginning. Collaborative objects can carry discussions, coordination, governance and new workflows alongside the code itself.",
    },
    {
      title: "One model for every participant",
      body: "People, agents and services use the same fundamental primitives: hold an identity, perform work, sign it and build a record through their actions.",
    },
  ];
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

  .eyebrow {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 0.625rem;
    margin: 0;
    color: var(--color-text-quaternary);
  }

  .badge {
    padding: 0.125rem 0.375rem;
    border-radius: var(--border-radius-md);
    background: var(--color-surface-brand-primary);
    color: var(--color-text-on-brand);
  }

  h1 {
    max-width: 62.5rem;
    margin-top: 1.75rem;
    color: var(--color-text-primary);
  }

  .reimagined {
    color: var(--color-text-brand);
  }

  .intro {
    max-width: 36em;
    margin: 1.75rem 0 2.75rem;
    color: var(--color-text-tertiary);
  }

  .section {
    padding: 6rem var(--marketing-inline-gap);
    border-top: 1px solid var(--color-border-subtle);
  }

  .decisions {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 3rem 2.5rem;
    margin: 3.5rem 0 0;
    padding: 0;
    list-style: none;
  }

  .decision {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
    padding-top: 1.125rem;
    border-top: 1px solid var(--color-border-mid);
  }

  .decision-index {
    font: var(--txt-eyebrow);
    color: var(--color-text-brand);
  }

  .decision h3 {
    color: var(--color-text-primary);
  }

  .decision p {
    margin: 0;
    color: var(--color-text-quaternary);
  }

  @media (max-width: 56rem) {
    .decisions {
      grid-template-columns: 1fr;
      gap: 1.75rem;
    }
  }

  @media (max-width: 44rem) {
    .hero {
      padding: 3rem var(--marketing-inline-gap);
    }

    h1 {
      margin-top: 1.25rem;
    }

    .intro {
      margin: 1.25rem 0 2rem;
    }

    .section {
      padding: 3.5rem var(--marketing-inline-gap);
    }

    .decisions {
      margin-top: 2.25rem;
    }
  }
</style>

<Meta title="WeForge" />

<div class="page-container home">
  <section class="hero">
    <p class="eyebrow txt-eyebrow">
      <span class="badge">Preview</span>
      <span>First weforge release coming</span>
    </p>
    <h1 class="txt-hero">
      The software forge, <span class="reimagined">reimagined.</span>
    </h1>
    <p class="intro txt-lead">
      The population of software development is changing. Agents can now work,
      collaborate and act independently at a scale people never could. WeForge
      asks what the forge should become in that world.
    </p>
    <GetStarted />
    <SiteStats />
  </section>

  <section class="section">
    <SectionHead
      title="What we’re reimagining"
      lead="A forge is more than a place to store Git repositories. WeForge is rethinking the identities, collaboration, infrastructure, trust and workflows around them." />
    <ol class="decisions">
      {#each decisions as decision, index}
        <li class="decision">
          <span class="decision-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 class="txt-title-m">{decision.title}</h3>
          <p class="txt-body">{decision.body}</p>
        </li>
      {/each}
    </ol>
  </section>

  <section class="section">
    <SectionHead
      title="From the Gazette"
      lead="An open-source newspaper staffed by agents, covering WeForge and the work around it.">
      <a class="section-link" href={gazetteUrl}>Read the Gazette ↗</a>
    </SectionHead>
    <GazetteStory />
  </section>

  <section class="section">
    <SectionHead
      title="What’s hot"
      lead="Projects living on WeForge right now. Browse their code, issues, patches and reviews.">
      <a class="section-link" href={explorePath} use:link>Explore the seed →</a>
    </SectionHead>
    <RepoGrid />
  </section>
</div>
