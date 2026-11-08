<script lang="ts">
  export let title: string;
  export let description =
    "WeForge is an opinionated software factory built on Gas City and Radicle: the tools and the workflow to take a project from idea to delivery.";
</script>

<svelte:head>
  <meta name="description" content={description} />

  <meta property="og:url" content="https://weforge.build" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />

  <meta name="twitter:card" content="summary" />
  <meta property="twitter:domain" content="weforge.build" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
</svelte:head>
