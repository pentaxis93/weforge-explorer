import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

import { docsText, landingText, withText } from "../../vite-plugin-plain-text";

const root = path.resolve(__dirname, "../..");
const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");

function part(html: string, tag: "head" | "body"): string {
  const match = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*)</${tag}>`).exec(html);
  if (!match) {
    throw new Error(`no <${tag}>`);
  }
  return match[1];
}

function served(text: string, title?: string, description?: string) {
  const html = withText(indexHtml, text, title, description);
  return { html, head: part(html, "head"), body: part(html, "body") };
}

describe("the served HTML's plain text", () => {
  test("the landing text replaces the body's notice, not the head's style", () => {
    const { html, head, body } = served(landingText());

    expect(body).toContain('<main class="plain-text">');
    expect(body).toContain("and the forge where its work lives.");
    expect(body).toContain('<a href="/agents.md">agents.md</a>');
    expect(head).not.toContain("<main");
    expect(html).not.toContain("Javascript not enabled");
    expect(html.match(/<main\b/g)).toHaveLength(1);
  });

  test("the head's style sets the text as a page, not centred in the window", () => {
    const { head } = served(landingText());

    expect(head).toContain(".plain-text {");
    expect(head).not.toContain("100vh");
  });

  test.each(["about", "pages", "terms"])(
    "the %s page's text, title and description reach its HTML",
    page => {
      const source = fs.readFileSync(
        path.join(root, "src/marketing/docs", `${page}.md`),
        "utf8",
      );
      const docs = docsText(source);
      const { html, head, body } = served(
        docs.html,
        docs.title,
        docs.description,
      );

      expect(html).toContain(`<title>${docs.title}</title>`);
      expect(head).toContain(`content="${docs.description}"`);
      expect(body).toContain('<main class="plain-text">');
      expect(body).not.toContain("<script>");
      expect(body).not.toContain("<Meta");
      expect(html.match(/<main\b/g)).toHaveLength(1);
    },
  );

  test("a docs page's text replaces the landing text, as the build does", () => {
    // The build writes each docs page from index.html after the landing text
    // is already in it.
    const landing = withText(indexHtml, landingText());
    const html = withText(landing, "<main>docs</main>");

    expect(html.match(/<main\b/g)).toHaveLength(1);
    expect(html).not.toContain("and the forge where its work lives.");
    expect(html.match(/\.plain-text \{/g)).toHaveLength(1);
  });

  test("a docs page's unknown Svelte expression is refused", () => {
    expect(() =>
      docsText(
        '<Meta title="T" description="D" />\n\n<a href={elsewhere}>x</a>\n',
      ),
    ).toThrow("Svelte expression");
  });
});
