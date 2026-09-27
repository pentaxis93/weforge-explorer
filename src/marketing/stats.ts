import * as z from "zod";

import { statsUrl } from "./destinations";

const statsFileSchema = z.object({
  version: z.literal(1),
  stats: z.record(z.string(), z.unknown()),
});

const countSchema = z.number().int().nonnegative();

const knownStats = [
  "identities",
  "repositories",
  "issues",
  "commits",
  "patches",
  "releases",
];

export type SiteStat = { key: string; label: string; count: number };

export async function fetchStats(): Promise<SiteStat[]> {
  try {
    const response = await fetch(statsUrl, {
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      return [];
    }
    const file = statsFileSchema.parse(await response.json());
    return knownStats.flatMap(key => {
      const count = countSchema.safeParse(file.stats[key]);
      return count.success ? [{ key, label: key, count: count.data }] : [];
    });
  } catch {
    return [];
  }
}

export function formatCount(count: number): string {
  return count.toLocaleString("en-GB");
}
