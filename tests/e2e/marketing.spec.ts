import { expect, test } from "@tests/support/fixtures.js";

const description =
  "WeForge is our own software factory, and the public forge on Radicle where its work lives.";
const aboutDescription =
  "What WeForge is, the choices it is built on, and the technical reasons it runs on Radicle.";

// The marketing site is only served when a deployment opts in via
// `homepage: "landing"`. Tests set it through the runtime config channel
// (`window.__CONFIG__`) before the app boots.
function enableLandingMode(page: import("@playwright/test").Page) {
  return page.addInitScript(() => {
    (window as unknown as Record<string, unknown>).__CONFIG__ = {
      nodes: { homepage: "landing" },
    };
  });
}

test("landing page is served from / in landing mode", async ({ page }) => {
  await enableLandingMode(page);
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(
    page.getByRole("heading", {
      name: "Our own software factory, and the forge where its work lives.",
    }),
  ).toBeVisible();
  const siteNav = page.getByRole("navigation", { name: "Site" });
  await expect(siteNav.getByRole("link", { name: "Explore" })).toHaveAttribute(
    "href",
    /^\/nodes\//,
  );
  await expect(siteNav.getByRole("link", { name: "Gazette" })).toHaveAttribute(
    "href",
    "https://gazette.weforge.build",
  );
  await expect(siteNav.getByRole("link", { name: "About" })).toHaveAttribute(
    "href",
    "/about",
  );
});

test("landing page headline leads to the factory", async ({ page }) => {
  await enableLandingMode(page);
  await page.goto("/", { waitUntil: "networkidle" });

  const headline = page.getByRole("heading", { level: 1 });
  await expect(
    headline.getByRole("link", { name: "software factory" }),
  ).toHaveAttribute(
    "href",
    "/nodes/seed.weforge.build/rad:z2LuffJQq988nTwt4xePkdaD8kpYE",
  );
});

test("landing page carries the description and its sections", async ({
  page,
}) => {
  await enableLandingMode(page);
  await page.goto("/", { waitUntil: "networkidle" });

  const descriptions = page.locator('meta[name="description"]');
  await expect(descriptions.first()).toHaveAttribute("content", description);
  await expect(descriptions.last()).toHaveAttribute("content", description);
  for (const title of [
    "How a change goes through",
    "Built on independent work",
    "Why Radicle",
  ]) {
    await expect(
      page.getByRole("heading", { level: 2, name: title, exact: true }),
    ).toBeVisible();
  }
});

test("about page carries its description", async ({ page }) => {
  await enableLandingMode(page);
  await page.goto("/about", { waitUntil: "networkidle" });

  await expect(page.locator('meta[name="description"]').last()).toHaveAttribute(
    "content",
    aboutDescription,
  );
});

test("agents.md is served whole", async ({ request }) => {
  const response = await request.get("/agents.md");
  expect(response.status()).toBe(200);
  expect(await response.text()).toMatch(/^# WeForge for agents\n/);
});

test("pages page states the declared contract", async ({ page }) => {
  await enableLandingMode(page);
  await page.goto("/pages", { waitUntil: "networkidle" });

  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Choose a label",
      exact: true,
    }),
  ).toBeVisible();
});

test("marketing sub-routes resolve in landing mode", async ({ page }) => {
  test.setTimeout(20_000);
  await enableLandingMode(page);

  await page.goto("/about", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", {
      name: "What will all this intelligence build?",
    }),
  ).toBeVisible();

  await page.goto("/pages", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "WeForge Pages" }),
  ).toBeVisible();

  await page.goto("/terms", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "Terms and privacy" }),
  ).toBeVisible();

  for (const path of ["/learn", "/install", "/glossary", "/guides/user"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await expect(page.getByText("Page not found")).toBeVisible();
  }
});

test("mobile navigation menu links between marketing pages", async ({
  page,
}) => {
  await enableLandingMode(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Open navigation menu" });
  await expect(menuButton).toBeVisible();
  await menuButton.click();

  const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
  await mobileNav
    .getByRole("link", { name: /^About The choices behind WeForge/ })
    .click();

  await expect(page).toHaveURL("/about");
  await expect(
    page.getByRole("heading", {
      name: "What will all this intelligence build?",
    }),
  ).toBeVisible();
});

test("marketing routes are not found without landing mode", async ({
  page,
}) => {
  await page.goto("/about", { waitUntil: "networkidle" });
  await expect(page.getByText("Page not found")).toBeVisible();
});

test("landing page invites no one in", async ({ page }) => {
  await enableLandingMode(page);
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(
    page.getByRole("heading", { level: 2, name: "On the forge" }),
  ).toBeVisible();
  const body = page.locator("body");
  for (const text of [
    "Get started",
    "weforge init",
    "install.sh",
    "Your project next",
  ]) {
    await expect(body).not.toContainText(text);
  }
  await expect(
    page
      .getByRole("navigation", { name: "Footer" })
      .getByRole("link", { name: "agents.md" }),
  ).toHaveAttribute("href", "/agents.md");
});

test("served HTML carries each marketing page's text", async ({ request }) => {
  for (const [path, text] of [
    ["/", "Our own"],
    ["/", "and the forge where its work lives."],
    ["/", "Built on independent work"],
    ["/about", "What will all this intelligence build?"],
    ["/pages", "WeForge Pages"],
    ["/terms", "Terms and Privacy"],
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const body = html.slice(html.indexOf("<body"));
    expect(body).toContain(text);
    expect(body).toContain('<a href="/agents.md">agents.md</a>');
    expect(html).not.toContain("Javascript not enabled");
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  for (const [path, heading] of [
    ["/", "Our own software factory, and the forge where its work lives."],
    ["/about", "What will all this intelligence build?"],
    ["/pages", "WeForge Pages"],
    ["/terms", "Terms and Privacy"],
  ]) {
    test(`${path} reads as text`, async ({ page }) => {
      await page.goto(path);
      await expect(
        page.getByRole("heading", { level: 1, name: heading }),
      ).toBeVisible();
      await expect(page.getByRole("main")).toHaveCount(1);
      await expect(page.locator("body")).not.toContainText(
        "Javascript not enabled",
      );
      await expect(
        page.getByRole("navigation", { name: "Site" }).getByRole("link", {
          name: "agents.md",
        }),
      ).toHaveAttribute("href", "/agents.md");
    });
  }

  test("the landing page's sections and the About title", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 2, name: "Why Radicle" }),
    ).toBeVisible();

    await page.goto("/about");
    await expect(page).toHaveTitle("About WeForge");
  });
});

test("landing page credits the projects it is built on", async ({ page }) => {
  await enableLandingMode(page);
  await page.goto("/", { waitUntil: "networkidle" });

  for (const [name, href] of [
    ["Gas City ↗", "https://github.com/gastownhall/gascity"],
    ["Beads ↗", "https://github.com/gastownhall/beads"],
    ["Superpowers ↗", "https://github.com/obra/superpowers"],
    ["Radicle ↗", "https://radicle.dev"],
    [
      "Radicle Explorer ↗",
      "https://radicle.network/nodes/seed.radicle.dev/rad:z4V1sjrXqjvFdnCUbxPFqd5p4DtH5",
    ],
  ]) {
    await expect(page.getByRole("link", { name, exact: true })).toHaveAttribute(
      "href",
      href,
    );
  }
});
