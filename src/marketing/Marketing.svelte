<script lang="ts">
  import type { DocsLoadedRoute, LandingRoute } from "./types";

  import Header from "@app/components/Header.svelte";

  import Docs from "./Docs.svelte";
  import Footer from "./Footer.svelte";
  import Home from "./Home.svelte";

  export let route: LandingRoute | DocsLoadedRoute;
</script>

<style>
  .layout {
    display: flex;
    flex-direction: column;
    max-width: 70rem;
    min-height: calc(100vh - var(--global-header-height));
    margin: 0 auto;
  }

  @media (min-width: 72rem) {
    .layout {
      border-inline: 1px solid var(--color-border-subtle);
    }
  }
</style>

<Header />

<div class="marketing">
  <div class="layout">
    {#if route.resource === "landing"}
      <Home />
    {:else if route.resource === "docs"}
      <Docs component={route.params.component} />
    {/if}
    <Footer />
  </div>
</div>
