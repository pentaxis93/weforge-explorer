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
  <h2 class="txt-section">Why WeForge</h2>
  <p class="first txt-title-l">
    Because we are strong when we can trust each other.
  </p>
  <p class="rest txt-lead">
    A forge where what is made is trust as much as code. Built on Radicle, so
    that no server, ours included, has to be trusted with your code or your
    reputation.
  </p>
  <a class="section-link" href={aboutPath} use:link>The longer story →</a>
</div>
