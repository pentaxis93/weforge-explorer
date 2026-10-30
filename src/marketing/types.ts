import type { ComponentType } from "svelte";

export interface LandingRoute {
  resource: "landing";
  params: undefined;
}

export type DocsPage = "about" | "pages" | "terms";

const docsPages: DocsPage[] = ["about", "pages", "terms"];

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
