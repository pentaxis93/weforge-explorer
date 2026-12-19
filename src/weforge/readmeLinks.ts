import type { Route } from "@app/weforge/upstream";

import GithubSlugger from "github-slugger";

import { canonicalize, routeToPath } from "@app/weforge/upstream";

// How a README's links and headings behave on the Explorer, written to the
// conventions a README's author writes to, which are GitHub's. Upstream's
// renderer calls into this module from `src/lib/markdown.ts`.

type RepoSourceRoute = Extract<Route, { resource: "repo.source" }>;

// A link that names its own scheme, such as `mailto:` or `ftp:`, leaves the
// repository; only a scheme-less link is a path inside it.
const scheme = /^[a-z][a-z0-9+.-]*:/i;

// Resolves a link in a rendered file against the repository page it is shown
// on. A link to another file keeps its fragment as written, so that
// `crates/weforge/README.md#install` lands on that file's Install section. A
// link to a section of the file being shown becomes a bare fragment, which the
// browser scrolls to itself, since the router does not navigate to the page it
// is already on.
export function resolveRepoLink(href: string, route: RepoSourceRoute): string {
  if (scheme.test(href)) {
    return href;
  }
  const hashAt = href.indexOf("#");
  const path = hashAt === -1 ? href : href.slice(0, hashAt);
  const fragment = hashAt === -1 ? "" : href.slice(hashAt);
  const base = route.path || "README.md";
  const target = canonicalize(path, base);
  if (fragment && path && target === shownFile(route)) {
    return fragment;
  }
  return routeToPath({ ...route, path: target, route: undefined }) + fragment;
}

// The file a repository page renders: the one its path names, or the README
// on the repository's home page.
function shownFile(route: RepoSourceRoute): string {
  return !route.path || route.path === "/"
    ? "README.md"
    : canonicalize(route.path, "README.md");
}

// The text a reader sees in a heading's rendered HTML, with its markup dropped
// and its character references decoded as the browser decodes them.
function headingText(html: string): string {
  return (
    new DOMParser().parseFromString(html, "text/html").body.textContent ?? ""
  );
}

// The slugger of each rendered document, which numbers repeated headings as
// GitHub does. Upstream makes a renderer for every document it renders, so
// keying by the renderer numbers headings within one document only.
const sluggers = new WeakMap<object, GithubSlugger>();

// Gives a heading the id GitHub would, from the text a reader sees in it.
export function headingId(renderer: object, html: string): string {
  let slugger = sluggers.get(renderer);
  if (!slugger) {
    slugger = new GithubSlugger();
    sluggers.set(renderer, slugger);
  }
  return slugger.slug(headingText(html));
}
