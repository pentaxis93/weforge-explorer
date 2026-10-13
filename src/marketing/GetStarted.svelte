<script lang="ts">
  import {
    installCommand,
    installScriptUrl,
    installPlatforms,
  } from "./install";

  import CopyCommand from "./CopyCommand.svelte";

  const agentsCommand = "curl -fsSL https://weforge.build/agents.md";
  const agentPrompt =
    "Read https://weforge.build/agents.md and initialize this project on WeForge. Use non-interactive commands and structured output where available.";

  type Setup = "agent" | "manual";

  const tabs: { id: Setup; label: string }[] = [
    { id: "agent", label: "Ask your agent" },
    { id: "manual", label: "Do it yourself" },
  ];

  let setup: Setup = "agent";
  const tabButtons: HTMLButtonElement[] = [];

  function onTabKeydown(event: KeyboardEvent, index: number) {
    const last = tabs.length - 1;
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : event.key === "ArrowLeft"
          ? (index + last) % tabs.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : undefined;
    if (next === undefined) {
      return;
    }
    event.preventDefault();
    setup = tabs[next].id;
    tabButtons[next].focus();
  }
</script>

<style>
  .get-started {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;
    width: 100%;
    scroll-margin-top: calc(var(--global-header-height) + 2rem);
  }

  .invite {
    display: flex;
    grid-column: 1 / -1;
    align-items: center;
    gap: 1rem;
    margin: 0 0 0.25rem;
    color: var(--color-text-quaternary);
    font: var(--txt-eyebrow);
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .invite::before,
  .invite::after {
    flex: 1;
    height: 1px;
    background: var(--color-border-mid);
    content: "";
  }

  .card {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    padding: 1.625rem 1.5rem;
    border: 1px solid var(--color-border-mid);
    border-radius: 0.75rem;
    background: var(--marketing-card-surface);
    text-align: left;
  }

  h2 {
    color: var(--color-text-primary);
  }

  .block {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
  }

  .block[hidden] {
    display: none;
  }

  .tabs {
    display: flex;
    gap: 0.5rem;
  }

  .tab {
    height: 2.5rem;
    padding: 0 1rem;
    border: 1px solid var(--color-border-strong);
    border-radius: var(--border-radius-lg);
    background: none;
    color: var(--color-text-secondary);
    font: var(--txt-small);
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
  }

  .tab:hover {
    color: var(--color-text-primary);
  }

  .tab.selected {
    border-color: var(--color-surface-brand-primary);
    background: var(--color-surface-brand-primary);
    color: var(--color-text-on-brand);
  }

  .tab:focus-visible {
    outline: 2px solid var(--color-border-brand);
    outline-offset: 2px;
  }

  .label {
    margin: 0;
    color: var(--color-text-secondary);
    font-weight: 600;
  }

  .note {
    margin: 0;
    color: var(--color-text-tertiary);
  }

  .steps {
    display: flex;
    flex-direction: column;
    gap: 1.125rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .steps li {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .index {
    margin-right: 0.5rem;
    font-family: "Fira Code", ui-monospace, monospace;
    color: var(--color-text-brand);
  }

  .option {
    margin: 0.25rem 0 0;
    color: var(--color-text-quaternary);
  }

  .more {
    align-self: flex-start;
    margin-top: auto;
    color: var(--color-text-quaternary);
    font-weight: 400;
  }

  .more:hover {
    color: var(--color-text-primary);
  }

  @media (max-width: 56rem) {
    .get-started {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 44rem) {
    .card {
      padding: 1.125rem 1rem;
    }

    .tab {
      flex: 1 1 0;
      padding: 0 0.5rem;
    }
  }
</style>

<div id="get-started" class="get-started">
  <p class="invite">Get started</p>
  <section class="card" aria-labelledby="for-humans">
    <h2 id="for-humans" class="txt-title-m">For humans</h2>
    <div class="tabs" role="tablist" aria-label="How to set up WeForge">
      {#each tabs as tab, index (tab.id)}
        <button
          bind:this={tabButtons[index]}
          role="tab"
          id="setup-tab-{tab.id}"
          class="tab"
          class:selected={setup === tab.id}
          aria-selected={setup === tab.id}
          aria-controls="setup-panel-{tab.id}"
          tabindex={setup === tab.id ? 0 : -1}
          on:click={() => (setup = tab.id)}
          on:keydown={event => onTabKeydown(event, index)}>
          {tab.label}
        </button>
      {/each}
    </div>
    <div
      class="block"
      role="tabpanel"
      id="setup-panel-agent"
      aria-labelledby="setup-tab-agent"
      hidden={setup !== "agent"}>
      <p class="note txt-small">Paste this into your coding agent:</p>
      <CopyCommand command={agentPrompt} multiline />
    </div>
    <div
      class="block"
      role="tabpanel"
      id="setup-panel-manual"
      aria-labelledby="setup-tab-manual"
      hidden={setup !== "manual"}>
      <ol class="steps">
        <li>
          <p class="label txt-small">
            <span class="index">1</span>
            Install WeForge
          </p>
          <CopyCommand command={installCommand} prompt />
          <p class="option txt-small">{installPlatforms}</p>
        </li>
        <li>
          <p class="label txt-small">
            <span class="index">2</span>
            Start a project
          </p>
          <p class="option txt-small">New repository</p>
          <CopyCommand command="weforge init my-project" prompt />
          <p class="option txt-small">Existing repository with a commit</p>
          <CopyCommand command="weforge init" prompt />
        </li>
      </ol>
      {#if installScriptUrl}
        <a class="more txt-small" href={installScriptUrl}>
          View install script →
        </a>
      {/if}
    </div>
  </section>

  <section class="card" aria-labelledby="for-agents">
    <h2 id="for-agents" class="txt-title-m">For agents</h2>
    <div class="block">
      <p class="label txt-small">Read agents.md</p>
      <p class="note txt-small">It always holds the current instructions.</p>
      <CopyCommand command={agentsCommand} prompt />
    </div>
    <a class="more txt-small" href="/agents.md">View agents.md →</a>
  </section>
</div>
