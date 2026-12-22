import type { Plugin } from "vite";

import fs from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";

import {
  agentsPath,
  credits,
  factoryPath,
  forge,
  forgePath,
  gazette,
  gazetteUrl,
  hero,
  path as changePath,
  whyRadicle,
} from "./src/marketing/copy";

// The site is a single-page app, so its served HTML held only a title, a
// description and a notice that JavaScript is off. This plugin writes each
// marketing page's text into the HTML the server sends, in place of the
// body's <noscript> notice: the landing page into index.html, and each docs
// page into <page>.html, which the server returns for /<page> (the seed's
// Caddy tries {path}.html before it falls back to index.html). It also
// replaces the head's <noscript> style, which centred the notice in the
// window, with one that sets the text as a readable page. A reader without
// JavaScript, and an agent that fetches the page, read the page's words; a
// browser running scripts ignores <noscript>, so the app is unchanged.

const docsPages = ["about", "pages", "terms"] as const;

// The <noscript> that follows <body>, not the one in <head>.
const bodyNoscriptPattern =
  /(<body\b[^>]*>[\s\S]*?)<noscript>[\s\S]*?<\/noscript>/;

const headNoscriptPattern =
  /<noscript>\s*<style>[\s\S]*?<\/style>\s*<\/noscript>(?=[\s\S]*<\/head>)/;

const plainTextStyle = `<noscript>
      <style>
        .plain-text {
          max-width: 42rem;
          margin: 0 auto;
          padding: 1.5rem 1rem 4rem;
          line-height: 1.6;
        }
        .plain-text nav {
          line-height: 2.75rem;
        }
        .plain-text a {
          color: var(--color-text-brand);
          text-decoration: underline;
        }
        .plain-text li {
          margin-block: 0.75rem;
        }
        .plain-text pre,
        .plain-text table {
          display: block;
          overflow-x: auto;
        }
        .plain-text code {
          overflow-wrap: anywhere;
        }
      </style>
    </noscript>`;

function escape(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function link(href: string, text: string): string {
  return `<a href="${escape(href)}">${escape(text)}</a>`;
}

const siteLinks = [
  link("/", "WeForge"),
  link("/about", "About"),
  link(forgePath, "Explore"),
  link("/pages", "Pages"),
  link("/terms", "Terms"),
  link(agentsPath, "agents.md"),
  link(gazetteUrl, "Gazette"),
].join(" · ");

function wrap(body: string): string {
  return `<noscript>
      <main class="plain-text">
        <nav aria-label="Site">${siteLinks}</nav>
${body}
        <p>Browsing the forge’s repositories in the Explorer needs JavaScript. Agents can read <a href="${agentsPath}">agents.md</a>.</p>
      </main>
    </noscript>`;
}

export function landingText(): string {
  const stages = changePath.stages
    .map(
      stage =>
        `<li><h3>${escape(stage.title)}</h3><p>${escape(stage.body)}</p></li>`,
    )
    .join("\n");
  const parts = credits.parts
    .map(
      part =>
        `<li><h3>${link(part.url, part.name)}</h3><p>${escape(part.body)}</p></li>`,
    )
    .join("\n");
  return wrap(`<h1>${escape(hero.before)} ${link(factoryPath, hero.link)}${escape(hero.after)} ${escape(hero.lineTwo)}</h1>
<p>${escape(hero.intro)}</p>
<p>${link(forgePath, forge.link)} · ${link(gazetteUrl, gazette.link)}</p>
<h2>${escape(changePath.title)}</h2>
<p>${escape(changePath.lead)}</p>
<ol>
${stages}
</ol>
<p>${link(changePath.record.href, changePath.record.text)}</p>
<h2>${escape(credits.title)}</h2>
<p>${escape(credits.lead)}</p>
<ul>
${parts}
</ul>
<h2>${escape(forge.title)}</h2>
<p>${escape(forge.lead)} ${link(forgePath, forge.link)}</p>
<h2>${escape(gazette.title)}</h2>
<p>${escape(gazette.lead)} ${link(gazetteUrl, gazette.link)}</p>
<h2>${escape(whyRadicle.title)}</h2>
<p>${escape(whyRadicle.first)}</p>
<p>${escape(whyRadicle.rest)}</p>
<p>${link("/about", "The longer story →")}</p>`);
}

export type DocsText = { title: string; description: string; html: string };

// Render a docs page's markdown as plain HTML. The page's Svelte parts are its
// <script>, its <Meta> line, which gives the title and description, and
// attribute expressions such as href={explorePath}, which the Explorer's
// address replaces. Any other expression in braces outside code is an error,
// so that a new one cannot reach the served HTML unrendered.
export function docsText(source: string): DocsText {
  const meta = /<Meta\b([^>]*)\/>/.exec(source);
  if (!meta) {
    throw new Error("docs page without a <Meta> line");
  }
  const attribute = (name: string) => {
    const match = new RegExp(`${name}="([^"]*)"`).exec(meta[1]);
    if (!match) {
      throw new Error(`docs page <Meta> without ${name}`);
    }
    return match[1];
  };
  const markdown = source
    .replace(/<script>[\s\S]*?<\/script>/, "")
    .replace(meta[0], "")
    .replace(/=\{explorePath\}/g, `="${forgePath}"`);
  const prose = markdown.replace(/```[\s\S]*?```/g, "").replace(/`[^`]*`/g, "");
  const expression = /=\{[^}]*\}/.exec(prose);
  if (expression) {
    throw new Error(`docs page holds a Svelte expression: ${expression[0]}`);
  }
  return {
    title: attribute("title"),
    description: attribute("description"),
    html: wrap(marked.parse(markdown, { async: false })),
  };
}

export function withText(
  html: string,
  text: string,
  title?: string,
  description?: string,
): string {
  if (!bodyNoscriptPattern.test(html)) {
    throw new Error("index.html holds no <noscript> in its body to fill");
  }
  if (!headNoscriptPattern.test(html)) {
    throw new Error("index.html holds no <noscript> style in its head");
  }
  let result = html
    .replace(headNoscriptPattern, () => plainTextStyle)
    .replace(bodyNoscriptPattern, (_match, before: string) => before + text);
  if (title !== undefined) {
    result = result.replace(
      /<title>[^<]*<\/title>/,
      () => `<title>${escape(title)}</title>`,
    );
  }
  if (description !== undefined) {
    result = result.replace(
      /(<meta\s+name="description"\s+content=")[^"]*(")/,
      (_match, start: string, end: string) =>
        `${start}${escape(description)}${end}`,
    );
  }
  return result;
}

export function plainText(): Plugin {
  let root = process.cwd();
  return {
    name: "weforge-plain-text",
    configResolved(config) {
      root = config.root;
    },
    transformIndexHtml: {
      order: "post",
      handler(html) {
        return withText(html, landingText());
      },
    },
    async writeBundle(options) {
      const outDir = options.dir;
      if (!outDir) {
        return;
      }
      const index = await fs.readFile(path.join(outDir, "index.html"), "utf8");
      for (const page of docsPages) {
        const source = await fs.readFile(
          path.join(root, "src/marketing/docs", `${page}.md`),
          "utf8",
        );
        const docs = docsText(source);
        await fs.writeFile(
          path.join(outDir, `${page}.html`),
          withText(index, docs.html, docs.title, docs.description),
        );
      }
    },
  };
}
