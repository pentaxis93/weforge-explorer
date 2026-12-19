<script lang="ts">
  import SectionHead from "./SectionHead.svelte";

  const claims = [
    {
      title: "Integrated",
      body: "Between Gas City and Radicle sit the methodology, the coding harnesses, the checks, and the publishing. Every part is chosen, pinned, and maintained with the rest, so the whole behaves as one.",
    },
    {
      title: "Yours",
      body: "Your keys, your repositories, your machines. The factory runs where you run it, and nothing signs on your behalf. Your project lives in its own replicated repository; WeForge keeps it available without becoming the place it has to live.",
    },
    {
      title: "Proven in use",
      body: "WeForge is a distribution: we select the parts, make them work together, run our own projects on the result, and refine it from what they teach us. Free to install and run, with everything you expect of a software forge.",
    },
  ];
</script>

<style>
  .claims {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 3rem;
    margin: 3.5rem 0 0;
    padding: 0;
    list-style: none;
  }

  .claim {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
  }

  .claim::before {
    content: "";
    width: 2rem;
    margin-bottom: 0.875rem;
    border-top: 2px solid var(--color-border-brand);
  }

  .claim h3 {
    color: var(--color-text-primary);
  }

  .claim p {
    margin: 0;
    color: var(--color-text-tertiary);
  }

  @media (max-width: 56rem) {
    .claims {
      grid-template-columns: minmax(0, 1fr);
      gap: 2.5rem;
    }
  }
</style>

<SectionHead
  title="One maintained whole"
  lead="Independently made parts, chosen and kept working together, so that the effort you spend goes into your project." />
<ul class="claims">
  {#each claims as claim}
    <li class="claim">
      <h3 class="txt-title-m">{claim.title}</h3>
      <p class="txt-body">{claim.body}</p>
    </li>
  {/each}
</ul>
