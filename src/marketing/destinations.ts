import type { BaseUrl } from "@http-client";
import type { Route } from "@app/lib/router/definitions";

import { determineSeed } from "@app/views/nodes/SeedSelector";

export const gazetteUrl = "https://gazette.weforge.build";

export const statsUrl =
  import.meta.env.VITE_STATS_URL ?? "https://weforge.build/stats.json";

export const landingRoute: Route = { resource: "landing", params: undefined };

export const aboutRoute: Route = {
  resource: "docs",
  params: { page: "about" },
};

export const termsRoute: Route = {
  resource: "docs",
  params: { page: "terms" },
};

export function exploreRoute(baseUrl: BaseUrl = determineSeed()): Route {
  return { resource: "nodes", params: { baseUrl, repoPageIndex: 0 } };
}
