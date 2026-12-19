<script lang="ts">
  import { link } from "./link";

  import SectionHead from "./SectionHead.svelte";

  const stages = [
    {
      numeral: "01",
      title: "Decide",
      body: "A brainstorm turns the idea into a design, and the approved design is the decision. It is the only approval the change needs; the rest is work and checks.",
    },
    {
      numeral: "02",
      title: "Plan",
      body: "The design becomes a plan: tasks small enough for one session to finish, in the order they depend on each other.",
    },
    {
      numeral: "03",
      title: "Build",
      body: "Sessions work the plan side by side, each in its own worktree. Every task is claimed, done, and closed in the open.",
    },
    {
      numeral: "04",
      title: "Verify",
      body: "Every patch gets an independent review and the repository’s own checks before it can merge.",
    },
    {
      numeral: "05",
      title: "Deliver",
      body: "One door merges. Deploys, releases, and the published record follow as steps of the same work, not as afterthoughts.",
    },
  ];
</script>

<style>
  .path {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 5rem;
    align-items: start;
  }

  .head {
    position: sticky;
    top: calc(var(--global-header-height) + 2rem);
  }

  .head :global(.head) {
    flex-direction: column;
    align-items: flex-start;
  }

  .stages {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .stage {
    position: relative;
    display: grid;
    grid-template-columns: 3rem minmax(0, 1fr);
    column-gap: 0.5rem;
    row-gap: 0.625rem;
    align-items: baseline;
    margin: 0 0 3rem;
    padding-left: 1.75rem;
  }

  .stage::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: -3rem;
    left: 0;
    border-left: 1px solid var(--color-border-subtle);
  }

  .stage:last-child {
    margin-bottom: 0;
  }

  .stage:last-child::before {
    bottom: auto;
    height: 1rem;
  }

  .numeral {
    grid-column: 1;
    color: var(--color-text-brand);
    font: var(--txt-eyebrow);
    font-family: "Fira Code", ui-monospace, monospace;
  }

  .stage h3 {
    grid-column: 2;
    color: var(--color-text-primary);
  }

  .stage p {
    grid-column: 2;
    margin: 0;
    color: var(--color-text-tertiary);
  }

  .section-link {
    display: inline-block;
    margin: 3rem 0 0 calc(1.75rem + 3.5rem);
    padding-bottom: 2px;
    border-bottom: 1px solid var(--color-border-strong);
    color: var(--color-text-primary);
    font: var(--txt-body);
    font-weight: 500;
  }

  .section-link:hover {
    border-color: var(--color-text-primary);
  }

  @media (max-width: 56rem) {
    .path {
      grid-template-columns: minmax(0, 1fr);
      gap: 3rem;
    }

    .head {
      position: static;
    }
  }

  @media (max-width: 44rem) {
    .stage {
      grid-template-columns: 2.5rem minmax(0, 1fr);
      padding-left: 1.25rem;
    }

    .section-link {
      margin-left: calc(1.25rem + 3rem);
    }
  }
</style>

<div class="path">
  <div class="head">
    <SectionHead
      title="From idea to delivery"
      lead="Five steps take a change from a glimmer in your eye to a merge you can trust. Every change to WeForge goes through them, and the record of each is there to read." />
  </div>
  <div class="sequence">
    <ol class="stages">
      {#each stages as stage}
        <li class="stage">
          <span class="numeral" aria-hidden="true">{stage.numeral}</span>
          <h3 class="txt-title-m">{stage.title}</h3>
          <p class="txt-body">{stage.body}</p>
        </li>
      {/each}
    </ol>
    <a
      class="section-link"
      href="/nodes/seed.weforge.build/rad:zfDzx7HXQQjT1x9ue1iMyHsjydQy/patches"
      use:link>
      Read this site’s own record →
    </a>
  </div>
</div>
