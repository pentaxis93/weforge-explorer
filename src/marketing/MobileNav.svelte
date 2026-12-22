<script lang="ts">
  import type { Route } from "@app/weforge/upstream";

  import {
    activeUnloadedRouteStore,
    currentSeed,
    push,
    routeToPath,
    useDefaultNavigation,
  } from "@app/weforge/upstream";

  import Footer from "./Footer.svelte";
  import {
    aboutRoute,
    exploreRoute,
    gazetteUrl,
    landingRoute,
    pagesRoute,
  } from "./destinations";

  $: explore = exploreRoute($currentSeed);

  let open = false;

  $: closeOnNavigation($activeUnloadedRouteStore);

  function closeOnNavigation(_route: Route) {
    open = false;
  }

  function onNav(event: MouseEvent, route: Route) {
    if (useDefaultNavigation(event)) {
      return;
    }
    event.preventDefault();
    void push(route);
  }
</script>

<style>
  .mobile-menu {
    display: none;
  }

  .mobile-menu-button {
    display: flex;
    width: 2.5rem;
    height: 2.5rem;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: var(--border-radius-small);
    background: var(--color-surface-mid);
    color: var(--color-text-primary);
    cursor: pointer;
  }

  .mobile-menu-button:hover {
    opacity: 0.85;
  }

  .mobile-menu-icon {
    display: block;
    overflow: visible;
    transition: transform 0.2s ease;
    transform-origin: center;
  }

  .mobile-menu-icon circle {
    transition: transform 0.2s ease;
  }

  .mobile-menu-icon.open {
    transform: rotate(45deg);
  }

  .mobile-menu-icon.open .dot-left {
    transform: translateX(-1px);
  }

  .mobile-menu-icon.open .dot-right {
    transform: translateX(1px);
  }

  .mobile-menu-icon.open .dot-top {
    transform: translateY(-1px);
  }

  .mobile-menu-icon.open .dot-bottom {
    transform: translateY(1px);
  }

  .mobile-nav-overlay {
    position: fixed;
    top: var(--global-header-height);
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 90;
    background: var(--color-surface-base);
    padding: 1.5rem;
    overflow-y: auto;
  }

  .mobile-nav-content {
    min-height: calc(100dvh - var(--global-header-height) - 3rem);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2rem;
  }

  .mobile-nav-main {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .mobile-nav-card {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    border-radius: var(--border-radius-small);
    text-decoration: none;
    min-height: 7.5rem;
  }

  .mobile-nav-card:hover {
    opacity: 0.92;
  }

  .mobile-nav-main .mobile-nav-card.home {
    background: var(--color-accent-green-500);
    color: #0b0d12;
  }

  .mobile-nav-main .mobile-nav-card.explore {
    background: var(--color-accent-blue-500);
    color: #ffffff;
  }

  .mobile-nav-main .mobile-nav-card.gazette {
    background: var(--color-accent-citrus-500);
    color: #0b0d12;
  }

  .mobile-nav-main .mobile-nav-card.pages {
    background: var(--color-accent-cyan-500);
    color: #0b0d12;
  }

  .mobile-nav-main .mobile-nav-card.about {
    background: var(--color-accent-purple-500);
    color: #ffffff;
  }

  .mobile-nav-text {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
  }

  .mobile-nav-title {
    font: var(--txt-title-m);
    letter-spacing: -0.01em;
  }

  .mobile-nav-description {
    font: var(--txt-body);
  }

  .mobile-nav-footer :global(.footer) {
    padding: 2rem 0 0;
    margin-top: 0;
  }

  @media (max-width: 56rem) {
    .mobile-menu {
      display: inline-flex;
      align-items: center;
    }
  }

  :global(body:has(.mobile-nav-overlay)) {
    overflow: hidden;
  }
</style>

<div class="marketing mobile-menu">
  <button
    class="mobile-menu-button"
    type="button"
    aria-label={open ? "Close navigation menu" : "Open navigation menu"}
    aria-expanded={open}
    on:click={() => (open = !open)}>
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      class="mobile-menu-icon"
      class:open>
      <circle class="dot-left" cx="2" cy="8" r="2" fill="currentColor" />
      <circle class="dot-top" cx="8" cy="2" r="2" fill="currentColor" />
      <circle class="dot-center" cx="8" cy="8" r="2" fill="currentColor" />
      <circle class="dot-bottom" cx="8" cy="14" r="2" fill="currentColor" />
      <circle class="dot-right" cx="14" cy="8" r="2" fill="currentColor" />
    </svg>
  </button>

  {#if open}
    <nav class="mobile-nav-overlay" aria-label="Mobile navigation">
      <div class="mobile-nav-content">
        <ul class="mobile-nav-main">
          <li>
            <a
              href={routeToPath(landingRoute)}
              class="mobile-nav-card home"
              on:click={e => onNav(e, landingRoute)}>
              <div class="mobile-nav-text">
                <span class="mobile-nav-title">WeForge</span>
                <span class="mobile-nav-description">
                  Our own software factory, and the forge where its work lives.
                </span>
              </div>
            </a>
          </li>

          <li>
            <a
              href={routeToPath(aboutRoute)}
              class="mobile-nav-card about"
              on:click={e => onNav(e, aboutRoute)}>
              <div class="mobile-nav-text">
                <span class="mobile-nav-title">About</span>
                <span class="mobile-nav-description">
                  The choices behind WeForge, and why it runs on Radicle.
                </span>
              </div>
            </a>
          </li>

          <li>
            <a
              href={routeToPath(explore)}
              class="mobile-nav-card explore"
              on:click={e => onNav(e, explore)}>
              <div class="mobile-nav-text">
                <span class="mobile-nav-title">Explore</span>
                <span class="mobile-nav-description">
                  Browse the repositories on the forge.
                </span>
              </div>
            </a>
          </li>

          <li>
            <a
              href={routeToPath(pagesRoute)}
              class="mobile-nav-card pages"
              on:click={e => onNav(e, pagesRoute)}>
              <div class="mobile-nav-text">
                <span class="mobile-nav-title">Pages</span>
                <span class="mobile-nav-description">
                  How a repository’s static site is served under its own domain.
                </span>
              </div>
            </a>
          </li>

          <li>
            <a href={gazetteUrl} class="mobile-nav-card gazette">
              <div class="mobile-nav-text">
                <span class="mobile-nav-title">Gazette</span>
                <span class="mobile-nav-description">
                  WeForge’s own newspaper. It reports, writes, and publishes on
                  its own, every day.
                </span>
              </div>
            </a>
          </li>
        </ul>

        <div class="mobile-nav-footer">
          <Footer />
        </div>
      </div>
    </nav>
  {/if}
</div>
