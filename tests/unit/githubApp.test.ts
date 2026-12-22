import fs from "node:fs";

import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

const html = fs.readFileSync("public/github-app/index.html", "utf8");
const script = fs.readFileSync("public/github-app/page.js", "utf8");

// The example link that the factory's registration command is tested against
// too, so that the two sides agree on the form of the link.
const fragment = "#manifest=%7B%22name%22%3A%22a-weforge%22%7D&state=00ff";

// What the command itself sends: its machine's address, and 32 bytes of state.
const factoryManifest =
  '{ "name": "a+b & c=d", "description": "100% the owner’s <b>factory</b>", "redirect_url": "http://127.0.0.1:4000/" }';
const factoryState = "0123456789abcdef".repeat(4);

function link(manifest: string, state: string): string {
  return `#manifest=${encodeURIComponent(manifest)}&state=${state}`;
}

function open(hash: string) {
  window.location.hash = hash;
  new Function(script)();
}

function visibleSection(): string | undefined {
  const visible = [...document.querySelectorAll("section")].filter(
    section => !section.hidden,
  );
  expect(visible).toHaveLength(1);
  return visible[0].id;
}

function form(): HTMLFormElement {
  return document.querySelector("form") as HTMLFormElement;
}

describe("GitHub App registration page", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    document.documentElement.innerHTML = html;
  });

  afterEach(() => {
    window.location.hash = "";
    vi.unstubAllGlobals();
  });

  test("a link gives the form its action and its one field", () => {
    open(fragment);

    expect(visibleSection()).toBe("ready");
    expect(form().method).toBe("post");
    expect(form().action).toBe(
      "https://github.com/settings/apps/new?state=00ff",
    );
    expect([...new FormData(form())]).toEqual([
      ["manifest", '{"name":"a-weforge"}'],
    ]);
  });

  test("a factory's manifest reaches the form as it was written", () => {
    open(link(factoryManifest, factoryState));

    expect(visibleSection()).toBe("ready");
    expect(new FormData(form()).get("manifest")).toBe(factoryManifest);
    expect(new URL(form().action).searchParams.get("state")).toBe(factoryState);
  });

  test("without a link it says what the page is for", () => {
    open("");

    expect(visibleSection()).toBe("start");
    const text = document.querySelector("main")?.textContent ?? "";
    expect(text.replace(/\s+/g, " ")).toContain(
      "registers your own WeForge factory as a GitHub App on your account",
    );
  });

  test.each([
    ["no state", "#manifest=%7B%7D"],
    ["no manifest", "#state=00ff"],
    ["a manifest cut short", "#manifest=%7B%22name%22%3A%22a-we&state=00ff"],
    ["a broken escape", "#manifest=%7B%7D%2&state=00ff"],
    ["a manifest that is not an object", "#manifest=null&state=00ff"],
    [
      "a factory's state cut short",
      link(factoryManifest, factoryState.slice(0, -2)),
    ],
    ["half a byte of state", "#manifest=%7B%7D&state=00f"],
    [
      "a redirect to another host",
      link('{"redirect_url":"http://127.0.0.1:1@example.com/"}', factoryState),
    ],
    ["a state that is not hex", "#manifest=%7B%7D&state=00ff%26a%3Db"],
  ])("a link with %s is refused", (_, hash) => {
    open(hash);

    expect(visibleSection()).toBe("broken");
    expect(form().hasAttribute("action")).toBe(false);
  });
});
