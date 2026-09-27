<script lang="ts">
  import type { ComponentType } from "svelte";

  import MarkdownLayout from "./MarkdownLayout.svelte";

  export let component: ComponentType;
</script>

<MarkdownLayout>
  <svelte:component this={component} />
</MarkdownLayout>
