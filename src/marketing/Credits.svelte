<script lang="ts">
  import { radicleExplorerUrl } from "./destinations";

  import SectionHead from "./SectionHead.svelte";

  // The independent projects WeForge is assembled from, in the order a change
  // meets them.
  const parts = [
    {
      name: "Gas City",
      url: "https://github.com/gastownhall/gascity",
      body: "Runs the coding agents and coordinates their work across repositories.",
    },
    {
      name: "Beads",
      url: "https://github.com/gastownhall/beads",
      body: "Tracks the work, in an issue tracker stored in Dolt.",
    },
    {
      name: "Superpowers",
      url: "https://github.com/obra/superpowers",
      body: "The development methodology the factory follows for design and implementation.",
    },
    {
      name: "Radicle",
      url: "https://radicle.dev",
      body: "The peer-to-peer forge, built on Git, that holds the code, issues, patches, and reviews.",
    },
    {
      name: "Radicle Explorer",
      url: radicleExplorerUrl,
      body: "The base of this site, and of its browser for the forge’s repositories.",
    },
  ];
</script>

<style>
  .parts {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 3rem;
    margin: 3.5rem 0 0;
    padding: 0;
    list-style: none;
  }

  .part {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
  }

  .part::before {
    content: "";
    width: 2rem;
    margin-bottom: 0.875rem;
    border-top: 2px solid var(--color-border-brand);
  }

  .part h3 a {
    color: var(--color-text-primary);
  }

  .part h3 a:hover {
    text-decoration: underline;
  }

  .part p {
    margin: 0;
    color: var(--color-text-tertiary);
  }

  @media (max-width: 56rem) {
    .parts {
      grid-template-columns: minmax(0, 1fr);
      gap: 2.5rem;
    }
  }
</style>

<SectionHead
  title="Built on independent work"
  lead="WeForge is assembled from projects that other people make and maintain. We choose the parts, pin their versions, and keep them working together." />
<ul class="parts">
  {#each parts as part}
    <li class="part">
      <h3 class="txt-title-m"><a href={part.url}>{part.name} ↗</a></h3>
      <p class="txt-body">{part.body}</p>
    </li>
  {/each}
</ul>
