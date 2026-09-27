<script lang="ts">
  export let size: number = 22;
</script>

<style>
  svg {
    display: block;
    flex-shrink: 0;
    color: var(--color-border-brand);
  }
</style>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
  <g
    fill="none"
    stroke="currentColor"
    stroke-width="3.5"
    stroke-linecap="round"
    stroke-linejoin="round">
    <path d="m14 10-2-2-8 8 8 8 8-8-2-2" />
    <path d="m14 18-2-2 8-8 8 8-8 8-2-2" />
  </g>
</svg>
