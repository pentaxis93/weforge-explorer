import { expect, test } from "@tests/support/fixtures.js";

const description =
  "WeForge is an opinionated software factory built on Gas City and Radicle: the tools and the workflow to take a project from idea to delivery.";
const aboutDescription =
  "Why WeForge exists: a software factory built so that useful work outlasts whoever did it, and trust grows from a record anyone can check.";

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
      name: "An opinionated software factory, from idea to delivery.",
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
    "From idea to delivery",
    "One maintained whole",
    "Why WeForge",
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
  await mobileNav.getByRole("link", { name: /^About Why WeForge/ }).click();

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

test("landing page gives the install command", async ({ page }) => {
  await enableLandingMode(page);
  await page.goto("/", { waitUntil: "networkidle" });

  await page.getByRole("tab", { name: "Do it yourself" }).click();
  const panel = page.getByRole("tabpanel", { name: "Do it yourself" });
  await expect(
    panel.getByText("curl -fsSL https://weforge.build/install.sh | sh"),
  ).toBeVisible();
  await expect(
    panel.getByText(
      "Runs on x86_64 Linux, and on Windows in WSL2. ARM64 Linux and macOS builds are untested.",
    ),
  ).toBeVisible();
  await expect(
    panel.getByRole("link", { name: "View install script →" }),
  ).toHaveAttribute("href", "/install.sh");
});
