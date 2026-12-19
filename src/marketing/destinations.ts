import type { BaseUrl, Route } from "@app/weforge/upstream";

export const gazetteUrl = "https://gazette.weforge.build";

export const radicleExplorerUrl =
  "https://radicle.network/nodes/seed.radicle.dev/rad:z4V1sjrXqjvFdnCUbxPFqd5p4DtH5";

// The factory lives in weforge-method on WeForge's seed. Its README opens with
// what the factory is, so the landing page's headline leads there.
export const factoryPath =
  "/nodes/seed.weforge.build/rad:z2LuffJQq988nTwt4xePkdaD8kpYE";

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
