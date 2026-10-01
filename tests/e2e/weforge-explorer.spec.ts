import { expect, sourceBrowsingRid, test } from "@tests/support/fixtures.js";

test("node page shows the site nav without a node selector", async ({
  page,
}) => {
  await page.goto("/nodes/localhost", { waitUntil: "networkidle" });

  const siteNav = page.getByRole("navigation", { name: "Site" });
  await expect(siteNav.getByRole("link", { name: "About" })).toBeVisible();
  await expect(siteNav.getByRole("link", { name: "Explore" })).toBeVisible();
  await expect(siteNav.getByRole("link", { name: "Gazette" })).toBeVisible();

  await expect(
    page.getByRole("button", { name: "Current node selector" }),
  ).toHaveCount(0);
});

test("repo page starts its breadcrumbs at the repository", async ({ page }) => {
  await page.goto(`/nodes/localhost/${sourceBrowsingRid}`, {
    waitUntil: "networkidle",
  });

  await expect(
    page.getByRole("button", { name: "Current node selector" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("navigation", { name: "Breadcrumb" }),
  ).toContainText("source-browsing");
});
