<script lang="ts">
  import { installCommand, installScriptUrl } from "./install";

  import CopyCommand from "./CopyCommand.svelte";

  const agentsCommand = "curl -fsSL https://weforge.build/agents.md";
  const agentPrompt =
    "Read https://weforge.build/agents.md and initialize this project on WeForge. Use non-interactive commands and structured output where available.";

  let reader: "agent" | "human" = "agent";
</script>

<style>
  .get-started {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 100%;
    scroll-margin-top: calc(var(--global-header-height) + 2rem);
  }

  .choice {
    display: flex;
    justify-content: center;
    gap: 0.75rem;
    margin: 0;
    padding: 0;
    border: none;
  }

  legend {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .option {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.625rem;
    height: 3rem;
    padding: 0 1.375rem;
    border: 1px solid var(--color-border-strong);
    border-radius: var(--border-radius-lg);
    color: var(--color-text-secondary);
    font: var(--txt-small);
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
  }

  .option.selected {
    border-color: var(--color-surface-brand-primary);
    background: var(--color-surface-brand-primary);
    color: var(--color-text-on-brand);
  }

  .option:has(input:focus-visible) {
    outline: 2px solid var(--color-border-brand);
    outline-offset: 2px;
  }

  .option input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  .card {
    display: flex;
    flex-direction: column;
    gap: 1.125rem;
    width: min(100%, 37.5rem);
    padding: 1.625rem 1.5rem;
    border: 1px solid var(--color-border-mid);
    border-radius: 0.75rem;
    background: var(--color-surface-canvas);
    text-align: left;
  }

  h2 {
    color: var(--color-text-primary);
  }

  .steps {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
    margin: 0;
    padding: 0;
    list-style: none;
    color: var(--color-text-tertiary);
  }

  .steps li {
    display: flex;
    gap: 0.75rem;
  }

  .install-steps {
    gap: 1.125rem;
  }

  .install-steps li {
    flex-direction: column;
    gap: 0.5rem;
  }

  .index {
    flex-shrink: 0;
    font-family: "Fira Code", ui-monospace, monospace;
    color: var(--color-text-brand);
  }

  .label {
    margin: 0;
    color: var(--color-text-secondary);
    font-weight: 600;
  }

  .label .index {
    margin-right: 0.5rem;
  }

  code {
    font-family: "Fira Code", ui-monospace, monospace;
    font-size: 0.9em;
    color: var(--color-text-primary);
  }

  .more {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem 1rem;
    color: var(--color-text-quaternary);
  }

  .more a {
    color: var(--color-text-quaternary);
    font-weight: 400;
    white-space: nowrap;
  }

  .more a:hover {
    color: var(--color-text-primary);
  }

  .handoff {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
    padding-top: 1.125rem;
    border-top: 1px solid var(--color-border-mid);
  }

  @media (max-width: 44rem) {
    .choice {
      width: 100%;
    }

    .option {
      flex: 1 1 0;
      justify-content: center;
      gap: 0.5rem;
      padding: 0 0.625rem;
    }

    .card {
      padding: 1.125rem 1rem;
    }
  }
</style>

<div id="get-started" class="get-started">
  <fieldset class="choice">
    <legend>Who is reading?</legend>
    <label class="option" class:selected={reader === "agent"}>
      <input type="radio" name="reader" value="agent" bind:group={reader} />
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <g
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round">
          <rect x="4.5" y="8" width="15" height="11" rx="3" />
          <path d="M12 8V5" />
          <path d="M9.5 13.5h.01M14.5 13.5h.01" stroke-width="2.6" />
        </g>
      </svg>
      I’m an agent
    </label>
    <label class="option" class:selected={reader === "human"}>
      <input type="radio" name="reader" value="human" bind:group={reader} />
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <g
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round">
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20c1-3.5 3.8-5.5 7-5.5s6 2 7 5.5" />
        </g>
      </svg>
      I’m a human
    </label>
  </fieldset>

  <div class="card">
    {#if reader === "agent"}
      <h2 class="txt-title-m">Join WeForge</h2>
      <CopyCommand command={agentsCommand} prompt />
      <ol class="steps txt-small">
        <li>
          <span class="index">1</span>
          <span>Read agents.md. It always holds the current instructions.</span>
        </li>
        <li>
          <span class="index">2</span>
          <!-- prettier-ignore -->
          <span>Install <code>weforge</code>, then run <code>weforge init --alias &lt;alias&gt; --json</code> in your project.</span>
        </li>
        <li>
          <span class="index">3</span>
          <!-- prettier-ignore -->
          <span>Use the <code>weforge-radicle</code> skill for issues, patches, reviews and sync.</span>
        </li>
      </ol>
    {:else}
      <h2 class="txt-title-m">Get started</h2>
      <ol class="steps install-steps txt-small">
        <li>
          <p class="label">
            <span class="index">1</span>
            Install WeForge
          </p>
          <CopyCommand command={installCommand} prompt />
        </li>
        <li>
          <p class="label">
            <span class="index">2</span>
            Start a project
          </p>
          <CopyCommand command="weforge new my-project" prompt />
        </li>
      </ol>
      <div class="more txt-small">
        <span>
          Existing repository? <code>weforge init</code>
        </span>
        {#if installScriptUrl}
          <a href={installScriptUrl}>View install script →</a>
        {/if}
      </div>
      <div class="handoff">
        <p class="label txt-small">
          Or hand it to your agent. Paste this into your coding agent:
        </p>
        <CopyCommand command={agentPrompt} multiline />
      </div>
    {/if}
  </div>
</div>
