import type { ComponentType } from "svelte";
import type { DocsLoadedRoute, DocsPage, DocsRoute } from "./types";

import { isDocsPage } from "./types";

export type {
  DocsLoadedRoute,
  DocsPage,
  DocsRoute,
  LandingRoute,
} from "./types";

// Dynamic imports use static specifiers so Vite can bundle each doc as its own
// chunk. The `.md` files are compiled to Svelte components by mdsvex.
const docsLoaders = new Map<
  DocsPage,
  () => Promise<{ default: ComponentType }>
>([
  ["about", () => import("./docs/about.md")],
  ["pages", () => import("./docs/pages.md")],
  ["terms", () => import("./docs/terms.md")],
]);

const docsTitles = new Map<DocsPage, string>([
  ["about", "About"],
  ["pages", "Pages"],
  ["terms", "Notice"],
]);

export function docsTitle(page: DocsPage): string[] {
  return [docsTitles.get(page) ?? "Docs", "WeForge"];
}

// Resolve a marketing sub-route from its leading path segment and remainder.
// Gating (only available when `homepage === "landing"`) is enforced by the
// caller in the core router.
export function marketingRoute(
  resource: string,
  segments: string[],
): DocsRoute | null {
  if (isDocsPage(resource) && segments.length === 0) {
    return { resource: "docs", params: { page: resource } };
  }
  return null;
}

export async function loadDocsRoute(
  params: DocsRoute["params"],
): Promise<DocsLoadedRoute> {
  const loader = docsLoaders.get(params.page);
  if (!loader) {
    throw new Error(`Unknown docs page: ${params.page}`);
  }
  const mod = await loader();
  return {
    resource: "docs",
    params: { page: params.page, component: mod.default },
  };
}
