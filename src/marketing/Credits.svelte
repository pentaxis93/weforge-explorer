<script lang="ts">
  import { credits } from "./copy";

  import SectionHead from "./SectionHead.svelte";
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

<SectionHead title={credits.title} lead={credits.lead} />
<ul class="parts">
  {#each credits.parts as part}
    <li class="part">
      <h3 class="txt-title-m"><a href={part.url}>{part.name} ↗</a></h3>
      <p class="txt-body">{part.body}</p>
    </li>
  {/each}
</ul>
