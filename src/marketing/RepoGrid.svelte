<script lang="ts">
  import type { BaseUrl, Route } from "@app/weforge/upstream";

  import {
    HttpdClient,
    currentSeed,
    renderRepoAvatar,
    routeToPath,
  } from "@app/weforge/upstream";

  import { link } from "./link";

  import CopyCommand from "./CopyCommand.svelte";
  import { formatCount } from "./stats";

  type HotRepo = {
    name: string;
    description: string;
    rid: string;
    mergedPatches: number;
    path: string;
    avatar: string;
  };

  const maxRepos = 5;

  let repos: HotRepo[] = [];
  let loaded = false;
  let loadToken = 0;

  $: void loadRepos($currentSeed);

  async function loadRepos(seed: BaseUrl) {
    const token = ++loadToken;
    repos = [];
    loaded = false;
    try {
      const list = await new HttpdClient(seed).repo.getAll(
        { show: "all", perPage: maxRepos },
        { abort: AbortSignal.timeout(5000) },
      );
      if (token !== loadToken) {
        return;
      }
      repos = list.slice(0, maxRepos).map(repo => {
        const project = repo.payloads["xyz.radicle.project"];
        const route: Route = {
          resource: "repo.source",
          repo: repo.rid,
          node: seed,
        };
        return {
          name: project.data.name,
          description: project.data.description,
          rid: repo.rid,
          mergedPatches: project.meta.patches.merged,
          path: routeToPath(route),
          avatar: renderRepoAvatar(project.data.name),
        };
      });
    } catch {
      if (token === loadToken) {
        repos = [];
      }
    } finally {
      if (token === loadToken) {
        loaded = true;
      }
    }
  }

  function shortenRid(rid: string): string {
    return `${rid.slice(0, 12)}…${rid.slice(-6)}`;
  }
</script>

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
    gap: 1.25rem;
    margin: 3rem 0 0;
    padding: 0;
    list-style: none;
  }

  .card {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    height: 100%;
    padding: 1.375rem;
    border: 1px solid var(--color-border-mid);
    border-radius: 0.75rem;
    background: var(--marketing-card-surface);
    color: var(--color-text-primary);
    font-weight: 400;
    transition: border-color 0.15s ease;
  }

  .card:hover {
    border-color: var(--color-border-strong);
    color: var(--color-text-primary);
  }

  .card:hover h3 {
    color: var(--color-text-brand);
  }

  .arrow {
    flex-shrink: 0;
    margin-left: auto;
    align-self: flex-start;
    color: var(--color-text-quaternary);
    transition: transform 0.15s ease;
  }

  .card:hover .arrow {
    transform: translateX(0.25rem);
  }

  .identity {
    display: flex;
    align-items: center;
    gap: 0.875rem;
    min-width: 0;
  }

  .avatar {
    flex-shrink: 0;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: var(--border-radius-lg);
    image-rendering: pixelated;
  }

  .names {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
    min-width: 0;
  }

  h3 {
    overflow-wrap: anywhere;
    transition: color 0.15s ease;
  }

  .rid,
  .meta {
    font: var(--txt-eyebrow);
    color: var(--color-text-quaternary);
  }

  .description {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    color: var(--color-text-tertiary);
    line-clamp: 3;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }

  .meta {
    margin-top: auto;
  }

  .next {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0.75rem;
    padding: 1.375rem;
    border: 1px dashed var(--color-border-strong);
    border-radius: 0.75rem;
  }

  .next-title {
    color: var(--color-text-secondary);
  }

  @media (max-width: 56rem) {
    .grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 44rem) {
    .grid {
      margin-top: 2rem;
    }
  }
</style>

{#if loaded}
  <ul class="grid" style:--columns={Math.min(repos.length + 1, 3)}>
    {#each repos as repo (repo.rid)}
      <li>
        <a class="card" href={repo.path} use:link>
          <div class="identity">
            <img
              class="avatar"
              src={repo.avatar}
              alt=""
              width="40"
              height="40" />
            <div class="names">
              <h3 class="txt-title-m">{repo.name}</h3>
              <span class="rid">{shortenRid(repo.rid)}</span>
            </div>
            <span class="arrow" aria-hidden="true">→</span>
          </div>
          {#if repo.description}
            <p class="description txt-small">{repo.description}</p>
          {/if}
          <span class="meta">
            {formatCount(repo.mergedPatches)}
            {repo.mergedPatches === 1 ? "patch" : "patches"} merged
          </span>
        </a>
      </li>
    {/each}
    <li class="next">
      <span class="next-title txt-title-m">Your project next</span>
      <CopyCommand command="weforge init my-project" prompt />
    </li>
  </ul>
{/if}
