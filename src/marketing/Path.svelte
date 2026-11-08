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
      body: "Sessions work the plan side by side, each in its own worktree. Every task is claimed, done and closed in the open.",
    },
    {
      numeral: "04",
      title: "Verify",
      body: "Every patch gets an independent review and the repository’s own checks before it can merge.",
    },
    {
      numeral: "05",
      title: "Deliver",
      body: "One door merges. Deploys, releases and the published record follow as steps of the same work, not as afterthoughts.",
    },
  ];
</script>

<style>
  .stages {
    margin: 3.5rem 0 0;
    padding: 0;
    list-style: none;
  }

  .stage {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
    margin: 0 0 2.5rem;
  }

  .numeral {
    color: var(--color-text-brand);
    font-family: "Fira Code", ui-monospace, monospace;
  }

  .stage h3 {
    color: var(--color-text-primary);
  }

  .stage p {
    margin: 0;
    color: var(--color-text-tertiary);
  }

  .section-link {
    padding-bottom: 2px;
    border-bottom: 1px solid var(--color-border-strong);
    color: var(--color-text-primary);
    font: var(--txt-body);
    font-weight: 500;
  }

  .section-link:hover {
    border-color: var(--color-text-primary);
  }
</style>

<SectionHead
  title="From idea to delivery"
  lead="Five steps take a change from a glimmer in your eye to a merge you can trust. Every change to WeForge goes through them, and the record of each is there to read." />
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
