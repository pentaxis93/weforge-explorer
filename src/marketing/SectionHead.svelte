<script lang="ts">
  export let title: string;
  export let lead: string | undefined = undefined;
</script>

<style>
  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 3rem;
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: 0.875rem;
    max-width: 40em;
  }

  h2 {
    color: var(--color-text-primary);
  }

  .lead {
    margin: 0;
    color: var(--color-text-tertiary);
  }

  .head :global(.section-link) {
    flex-shrink: 0;
    padding-bottom: 2px;
    border-bottom: 1px solid var(--color-border-strong);
    color: var(--color-text-primary);
    font: var(--txt-body);
    font-weight: 500;
    white-space: nowrap;
  }

  .head :global(.section-link:hover) {
    border-color: var(--color-text-primary);
  }

  @media (max-width: 44rem) {
    .head {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.75rem;
    }
  }
</style>

<div class="head">
  <div class="text">
    <h2 class="txt-section">{title}</h2>
    <p class="lead txt-lead"><slot name="lead">{lead}</slot></p>
  </div>
  <slot />
</div>
