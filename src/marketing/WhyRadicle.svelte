<script lang="ts">
  import { routeToPath } from "@app/weforge/upstream";

  import { aboutRoute } from "./destinations";
  import { link } from "./link";

  const aboutPath = routeToPath(aboutRoute);
</script>

<style>
  .why {
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 36em;
    margin: 0 auto;
    padding: 2rem 0;
    text-align: center;
  }

  h2 {
    color: var(--color-text-primary);
  }

  .first {
    margin: 2rem 0 0;
    color: var(--color-text-primary);
  }

  .rest {
    margin: 1.5rem 0 2.5rem;
    color: var(--color-text-secondary);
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

  @media (max-width: 44rem) {
    .why {
      padding: 0;
    }
  }
</style>

<div class="why">
  <h2 class="txt-section">Why Radicle</h2>
  <p class="first txt-title-l">A repository that carries its own record.</p>
  <p class="rest txt-lead">
    On Radicle, a repository holds its issues, patches, and reviews beside its
    code, each signed by the key that made it. Any node can keep a copy and
    check every signature, so the forge’s record does not depend on our server.
  </p>
  <a class="section-link" href={aboutPath} use:link>The longer story →</a>
</div>
