import type { Route } from "@app/weforge/upstream";

import { describe, expect, test } from "vitest";

import { Renderer, markdown } from "@app/lib/markdown";
import { fragmentTarget } from "@app/weforge/fragment";

// A repository's home page, where the Explorer renders its README.
const repoHome: Route = {
  resource: "repo.source",
  node: { hostname: "seed.weforge.build", port: 443, scheme: "https" },
  repo: "rad:zyT4ocmuv2yx1aT2B9CQVwtVoFzr",
  path: "/",
};

// The page path the Explorer builds for a file in that repository.
const tree =
  "/nodes/seed.weforge.build:443/rad:zyT4ocmuv2yx1aT2B9CQVwtVoFzr/tree";

function render(content: string): string {
  return markdown({ linkify: true }).parse(content, {
    renderer: new Renderer(repoHome),
  }) as string;
}

describe("README links", () => {
  test("a relative link keeps its fragment", () => {
    expect(render("[Install](crates/weforge/README.md#install)")).toContain(
      `href="${tree}/crates/weforge/README.md#install"`,
    );
  });

  test("a relative link without a fragment is resolved as before", () => {
    expect(render("[Guide](docs/seed.md)")).toContain(
      `href="${tree}/docs/seed.md"`,
    );
  });

  test("a relative link keeps its fragment's case", () => {
    expect(render("[Line](src/main.rs#L12)")).toContain(
      `href="${tree}/src/main.rs#L12"`,
    );
  });

  test("a link to a section of the file shown is a bare fragment", () => {
    expect(render("[Use](README.md#use)")).toContain('href="#use"');
    expect(render("[Use](./README.md#use)")).toContain('href="#use"');
  });

  test("a mailto link is left as it is", () => {
    expect(render("[Write](mailto:contact@weforge.build)")).toContain(
      'href="mailto:contact@weforge.build"',
    );
    expect(render("<contact@weforge.build>")).toContain(
      'href="mailto:contact@weforge.build"',
    );
  });
});

describe("README heading ids", () => {
  test("follow GitHub's slugs on the decoded text", () => {
    expect(render("## A face's license")).toContain('id="a-faces-license"');
    expect(render("## Bring a project to WeForge")).toContain(
      'id="bring-a-project-to-weforge"',
    );
    expect(render("## `weforge` & friends")).toContain('id="weforge--friends"');
    expect(render("## 1. Start here")).toContain('id="1-start-here"');
    expect(render("## Area m²")).toContain('id="area-m"');
  });

  test("decode character references as the browser does", () => {
    expect(render("## Caf&eacute; menu")).toContain('id="café-menu"');
    expect(render("## A&nbsp;B")).toContain('id="ab"');
    expect(() => render("## Broken &#1114112; reference")).not.toThrow();
  });

  test("number past an id a heading already has", () => {
    const html = render("## Use\n\n## Use\n\n## Use-1");
    expect(html).toContain('id="use"');
    expect(html).toContain('id="use-1"');
    expect(html).toContain('id="use-1-1"');
  });

  test("number a repeated heading as GitHub does", () => {
    const html = render("## Use\n\n## Use\n\n## Use");
    expect(html).toContain('id="use"');
    expect(html).toContain('id="use-1"');
    expect(html).toContain('id="use-2"');
  });
});

describe("fragmentTarget", () => {
  test("finds an id that is not a valid CSS selector", () => {
    document.body.innerHTML = '<h2 id="1-start-here">1. Start here</h2>';
    expect(fragmentTarget("#1-start-here")?.textContent).toBe("1. Start here");
  });

  test("decodes a percent-encoded fragment", () => {
    document.body.innerHTML = '<h2 id="café">Café</h2>';
    expect(fragmentTarget("#caf%C3%A9")?.textContent).toBe("Café");
  });

  test("finds nothing for an empty or malformed fragment", () => {
    expect(fragmentTarget("#")).toBeUndefined();
    expect(fragmentTarget("#%E0%A4%A")).toBeUndefined();
  });
});
