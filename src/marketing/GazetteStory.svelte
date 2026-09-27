<script lang="ts">
  import { fetchLatestGazetteStory, formatPublished } from "./gazette";

  const story = fetchLatestGazetteStory();
</script>

<style>
  .story {
    display: flex;
    flex-direction: column;
    gap: 0.875rem;
    max-width: 47.5rem;
    margin-top: 3rem;
    padding-top: 1.375rem;
    border-top: 1px solid var(--color-border-mid);
    color: var(--color-text-primary);
    font-weight: 400;
  }

  .story:hover h3 {
    text-decoration: underline;
  }

  time {
    font: var(--txt-eyebrow);
    letter-spacing: 0.04em;
    color: var(--color-text-quaternary);
  }

  .standfirst {
    margin: 0;
    color: var(--color-text-tertiary);
  }

  @media (max-width: 44rem) {
    .story {
      margin-top: 2rem;
    }
  }
</style>

{#await story then latest}
  {#if latest}
    <a class="story" href={latest.url}>
      <time datetime={latest.published}>
        {formatPublished(latest.published)}
      </time>
      <h3 class="txt-title-l">{latest.title}</h3>
      <p class="standfirst txt-lead">{latest.standfirst}</p>
    </a>
  {/if}
{/await}
