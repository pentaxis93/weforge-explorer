import type { BaseUrl, Route } from "@app/weforge/upstream";

export { factoryPath, gazetteUrl, radicleExplorerUrl } from "./copy";

export const statsUrl =
  import.meta.env.VITE_STATS_URL ?? "https://weforge.build/stats.json";

export const landingRoute: Route = { resource: "landing", params: undefined };

export const aboutRoute: Route = {
  resource: "docs",
  params: { page: "about" },
};

export const pagesRoute: Route = {
  resource: "docs",
  params: { page: "pages" },
};

export const termsRoute: Route = {
  resource: "docs",
  params: { page: "terms" },
};

export function exploreRoute(baseUrl: BaseUrl): Route {
  return { resource: "nodes", params: { baseUrl, repoPageIndex: 0 } };
}
