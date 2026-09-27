import type { ComponentType } from "svelte";

export interface LandingRoute {
  resource: "landing";
  params: undefined;
}

export type DocsPage = "about" | "terms";

const docsPages: DocsPage[] = ["about", "terms"];

export function isDocsPage(page: string): page is DocsPage {
  return (docsPages as string[]).includes(page);
}

export interface DocsRoute {
  resource: "docs";
  params: { page: DocsPage };
}

export interface DocsLoadedRoute {
  resource: "docs";
  params: { page: DocsPage; component: ComponentType };
}
