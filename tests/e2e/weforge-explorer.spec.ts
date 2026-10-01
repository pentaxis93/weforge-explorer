import { expect, sourceBrowsingRid, test } from "@tests/support/fixtures.js";

const radicleExplorerUrl =
  "https://radicle.network/nodes/seed.radicle.dev/rad:z4V1sjrXqjvFdnCUbxPFqd5p4DtH5";

test("node page shows the site nav and the Built on line", async ({ page }) => {
  await page.goto("/nodes/localhost", { waitUntil: "networkidle" });

  const siteNav = page.getByRole("navigation", { name: "Site" });
  await expect(siteNav.getByRole("link", { name: "About" })).toBeVisible();
  await expect(siteNav.getByRole("link", { name: "Explore" })).toBeVisible();
  await expect(siteNav.getByRole("link", { name: "Gazette" })).toBeVisible();

  await expect(page.getByText("Built on Radicle Explorer")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Radicle Explorer" }),
  ).toHaveAttribute("href", radicleExplorerUrl);

  await expect(
    page.getByRole("button", { name: "Current node selector" }),
  ).toHaveCount(0);
});

test("repo page shows the Built on line without a node selector", async ({
  page,
}) => {
  await page.goto(`/nodes/localhost/${sourceBrowsingRid}`, {
    waitUntil: "networkidle",
  });

  await expect(page.getByText("Built on Radicle Explorer")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Current node selector" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("navigation", { name: "Breadcrumb" }),
  ).toContainText("source-browsing");
});
