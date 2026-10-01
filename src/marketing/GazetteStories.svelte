<script lang="ts">
  import { fetchGazetteStories, formatPublished } from "./gazette";

  const stories = fetchGazetteStories();
</script>

<style>
  .stories,
  .empty {
    margin-top: 3rem;
  }

  .stories {
    display: grid;
    gap: 1.25rem;
  }

  .columns {
    grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
  }

  .lead {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  }

  .card,
  .list {
    border: 1px solid var(--color-border-mid);
    border-radius: 0.75rem;
    background: var(--marketing-card-surface);
  }

  .card,
  .item {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    color: var(--color-text-primary);
    font-weight: 400;
  }

  .card {
    padding: 1.625rem 1.5rem;
    transition: border-color 0.15s ease;
  }

  .featured {
    gap: 0.875rem;
    padding: 2rem 2rem 1.75rem;
  }

  .card:hover {
    border-color: var(--color-border-strong);
  }

  h3 {
    margin: 0;
    transition: color 0.15s ease;
  }

  .card:hover h3,
  .item:hover h3 {
    color: var(--color-text-brand);
  }

  .featured h3,
  .featured .standfirst {
    max-width: 47.5rem;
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

  .arrow {
    display: inline-block;
    transition: transform 0.15s ease;
  }

  .card:hover .arrow,
  .item:hover .arrow {
    transform: translateX(0.25rem);
  }

  .heading {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem;
  }

  .heading .arrow {
    flex-shrink: 0;
    color: var(--color-text-quaternary);
  }

  .action {
    margin-top: auto;
    padding-top: 0.5rem;
    color: var(--color-text-primary);
    font: var(--txt-body);
    font-weight: 500;
  }

  .list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .list li + li {
    border-top: 1px solid var(--color-border-subtle);
  }

  .item {
    gap: 0.375rem;
    padding: 1.125rem 1.25rem;
  }

  .item h3 {
    font: var(--txt-body);
    font-weight: 600;
  }

  .empty {
    padding: 2rem 1.5rem;
    border: 1px dashed var(--color-border-mid);
    border-radius: 0.75rem;
    color: var(--color-text-quaternary);
    text-align: center;
  }

  .empty p {
    margin: 0;
  }

  @media (max-width: 56rem) {
    .columns,
    .lead {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 44rem) {
    .stories,
    .empty {
      margin-top: 2rem;
    }

    .card,
    .featured {
      padding: 1.125rem 1rem;
    }
  }
</style>

{#await stories then list}
  {#if list.length === 0}
    <div class="empty">
      <p class="txt-body">Stories from the Gazette appear here.</p>
    </div>
  {:else if list.length === 1 || list.length >= 4}
    <div class="stories" class:lead={list.length >= 4}>
      <a class="card featured" href={list[0].url}>
        <time datetime={list[0].published}>
          {formatPublished(list[0].published)}
        </time>
        <h3 class="txt-title-l">{list[0].title}</h3>
        <p class="standfirst txt-lead">{list[0].standfirst}</p>
        <span class="action">
          Read the story <span class="arrow" aria-hidden="true">→</span>
        </span>
      </a>
      {#if list.length >= 4}
        <ul class="list">
          {#each list.slice(1) as story}
            <li>
              <a class="item" href={story.url}>
                <time datetime={story.published}>
                  {formatPublished(story.published)}
                </time>
                <div class="heading">
                  <h3>{story.title}</h3>
                  <span class="arrow" aria-hidden="true">→</span>
                </div>
              </a>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {:else}
    <div class="stories columns" style:--columns={list.length}>
      {#each list as story}
        <a class="card" href={story.url}>
          <time datetime={story.published}>
            {formatPublished(story.published)}
          </time>
          <div class="heading">
            <h3 class="txt-title-m">{story.title}</h3>
            <span class="arrow" aria-hidden="true">→</span>
          </div>
          <p class="standfirst txt-body">{story.standfirst}</p>
        </a>
      {/each}
    </div>
  {/if}
{/await}
