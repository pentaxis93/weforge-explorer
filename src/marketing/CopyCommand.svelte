<script lang="ts">
  import { onDestroy } from "svelte";

  export let command: string;
  export let prompt: boolean = false;
  export let multiline: boolean = false;

  let isCopied = false;
  let resetCopyStateTimeout: ReturnType<typeof setTimeout> | undefined;

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(command);
      isCopied = true;
      if (resetCopyStateTimeout) clearTimeout(resetCopyStateTimeout);
      resetCopyStateTimeout = setTimeout(() => {
        isCopied = false;
      }, 2000);
    } catch (err) {
      console.error("Failed to copy to clipboard:", err);
    }
  }

  onDestroy(() => {
    if (resetCopyStateTimeout) clearTimeout(resetCopyStateTimeout);
  });
</script>

<style>
  .command {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    width: 100%;
    padding: 0.875rem 1rem;
    border: 1px solid var(--color-border-mid);
    border-radius: var(--border-radius-lg);
    background: var(--marketing-well-surface);
    color: var(--color-text-primary);
    font: var(--txt-command);
    text-align: left;
  }

  .command.multiline {
    align-items: flex-start;
  }

  .text {
    display: flex;
    gap: 1ch;
    min-width: 0;
  }

  .prompt {
    color: var(--color-text-brand);
    user-select: none;
  }

  code {
    font: inherit;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .copy-button {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    width: 1rem;
    height: 1rem;
    padding: 0;
    border: none;
    border-radius: 0.125rem;
    background: none;
    color: var(--color-text-tertiary);
    cursor: pointer;
  }

  .copy {
    position: relative;
    display: flex;
    flex-shrink: 0;
  }

  .copied {
    position: absolute;
    right: -0.5rem;
    bottom: calc(100% + 0.5rem);
    padding: 0.125rem 0.5rem;
    border-radius: var(--border-radius-sm);
    background: var(--color-text-primary);
    color: var(--color-surface-base);
    font: var(--txt-small);
    white-space: nowrap;
    pointer-events: none;
  }

  .copy-button:hover {
    color: var(--color-text-primary);
  }

  @media (max-width: 44rem) {
    .command {
      padding: 0.75rem 0.875rem;
    }
  }
</style>

<div class="command" class:multiline>
  <span class="text">
    {#if prompt}
      <span class="prompt" aria-hidden="true">$</span>
    {/if}
    <code>{command}</code>
  </span>
  <span class="copy">
    {#if isCopied}
      <span class="copied" aria-hidden="true">Copied</span>
    {/if}
    <button
      class="copy-button"
      aria-label={isCopied ? "Copied to clipboard" : "Copy to clipboard"}
      on:click={copyToClipboard}>
      {#if isCopied}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true">
          <path
            d="M3 8.5L6.5 12L13 5.5"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round" />
        </svg>
      {:else}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true">
          <rect x="2" y="6" width="8" height="8" stroke="currentColor" />
          <path d="M5 6V3H13V11H10" stroke="currentColor" />
        </svg>
      {/if}
    </button>
  </span>
</div>
