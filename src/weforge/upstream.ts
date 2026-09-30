import { derived } from "svelte/store";

import { determineSeed, selectedSeed } from "@app/views/nodes/SeedSelector";

export type { BaseUrl } from "@http-client";
export type { Route } from "@app/lib/router/definitions";

export { HttpdClient } from "@http-client";
export {
  activeUnloadedRouteStore,
  navigateToUrl,
  push,
  routeToPath,
  useDefaultNavigation,
} from "@app/lib/router";
export { renderRepoAvatar } from "@app/lib/avatar";

export const currentSeed = derived(selectedSeed, () => determineSeed());
