<script lang="ts">
  import { radicleExplorerUrl } from "@app/marketing/destinations";

  export let inset: boolean = false;
</script>

<style>
  .built-on {
    margin-top: auto;
    padding-top: 1rem;
    font: var(--txt-body-m-regular);
    color: var(--color-text-tertiary);
  }

  .inset {
    padding: 1rem;
  }

  a {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }

  a:hover {
    color: var(--color-text-primary);
  }
</style>

<!-- prettier-ignore -->
<div class="built-on" class:inset>Built on <a href={radicleExplorerUrl}>Radicle Explorer</a>.</div>
