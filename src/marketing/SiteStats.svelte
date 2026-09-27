<script lang="ts">
  import { fetchStats, formatCount } from "./stats";

  const stats = fetchStats();
</script>

<style>
  .stats {
    display: grid;
    grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
    width: 100%;
    margin: 3.5rem 0 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--color-border-subtle);
    text-align: left;
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
    padding: 1.25rem;
    border-bottom: 1px solid var(--color-border-subtle);
  }

  .stat + .stat {
    border-left: 1px solid var(--color-border-subtle);
  }

  .figure {
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--color-text-primary);
  }

  .label {
    color: var(--color-text-quaternary);
  }

  @media (max-width: 64rem) {
    .stats {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .stat + .stat {
      border-left: none;
    }

    .stat:nth-child(3n + 2),
    .stat:nth-child(3n + 3) {
      border-left: 1px solid var(--color-border-subtle);
    }
  }

  @media (max-width: 44rem) {
    .stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      margin-top: 2.5rem;
    }

    .stat {
      padding: 1rem 0.25rem 1rem 1rem;
    }

    .stat:nth-child(3n + 2),
    .stat:nth-child(3n + 3) {
      border-left: none;
    }

    .stat:nth-child(2n) {
      border-left: 1px solid var(--color-border-subtle);
    }
  }
</style>

{#await stats then list}
  {#if list.length > 0}
    <ul
      class="stats"
      aria-label="WeForge statistics"
      style:--columns={list.length}>
      {#each list as stat (stat.key)}
        <li class="stat">
          <span class="figure txt-figure">{formatCount(stat.count)}</span>
          <span class="label txt-small">{stat.label}</span>
        </li>
      {/each}
    </ul>
  {/if}
{/await}
