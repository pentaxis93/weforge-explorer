import * as z from "zod";

import { gazetteUrl } from "./destinations";

const gazetteStorySchema = z.object({
  title: z.string().min(1),
  standfirst: z.string().min(1),
  url: z.url({ protocol: /^https$/ }),
  published: z.iso.date(),
});

const gazetteFeedSchema = z.object({
  stories: z.array(z.unknown()),
});

export type GazetteStory = z.infer<typeof gazetteStorySchema>;

const storyLimit = 5;

export async function fetchGazetteStories(): Promise<GazetteStory[]> {
  try {
    const response = await fetch(`${gazetteUrl}/feed.json`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      return [];
    }
    const feed = gazetteFeedSchema.parse(await response.json());
    return feed.stories
      .flatMap(entry => {
        const story = gazetteStorySchema.safeParse(entry);
        return story.success ? [story.data] : [];
      })
      .slice(0, storyLimit);
  } catch {
    return [];
  }
}

export function formatPublished(published: string): string {
  return new Date(`${published}T00:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
