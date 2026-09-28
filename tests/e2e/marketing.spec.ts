import { expect, test } from "@tests/support/fixtures.js";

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
    page.getByRole("heading", { name: "The software forge, reimagined." }),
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

test("marketing sub-routes resolve in landing mode", async ({ page }) => {
  test.setTimeout(20_000);
  await enableLandingMode(page);

  await page.goto("/about", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", {
      name: "What will all this intelligence build?",
    }),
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
