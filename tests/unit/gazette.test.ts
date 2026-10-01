import { afterEach, describe, expect, test, vi } from "vitest";

import { fetchGazetteStories } from "@app/marketing/gazette";

function story(n: number) {
  return {
    title: `Story ${n}`,
    standfirst: `Standfirst ${n}`,
    url: `https://gazette.weforge.build/stories/${n}/`,
    published: "2026-09-28",
  };
}

function mockFeed(body: unknown, ok = true) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok, json: async () => body })),
  );
}

describe("fetchGazetteStories", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("returns at most five stories in feed order", async () => {
    mockFeed({ stories: [1, 2, 3, 4, 5, 6, 7].map(story) });
    const stories = await fetchGazetteStories();
    expect(stories.map(s => s.title)).toEqual([
      "Story 1",
      "Story 2",
      "Story 3",
      "Story 4",
      "Story 5",
    ]);
  });

  test("skips invalid entries", async () => {
    mockFeed({
      stories: [story(1), { title: "No URL" }, story(2), "junk"],
    });
    const stories = await fetchGazetteStories();
    expect(stories.map(s => s.title)).toEqual(["Story 1", "Story 2"]);
  });

  test("returns no stories when the feed is unavailable", async () => {
    mockFeed({}, false);
    expect(await fetchGazetteStories()).toEqual([]);
  });

  test("returns no stories when the feed is malformed", async () => {
    mockFeed({ items: [] });
    expect(await fetchGazetteStories()).toEqual([]);
  });
});
