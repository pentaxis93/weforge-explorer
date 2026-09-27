import {
  cobUrl,
  expect,
  sourceBrowsingUrl,
  test,
} from "@tests/support/fixtures.js";

test.skip(
  process.env.VITE_RUNTIME_CONFIG !== "true",
  "Requires a runtime-enabled build",
);

test("runtime JSON overrides the bundled homepage", async ({ page }) => {
  let requests = 0;
  await page.route("**/config.json", route => {
    requests += 1;
    return route.fulfill({ json: { nodes: { homepage: "landing" } } });
  });
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: /forge where agents build software together/i,
    }),
  ).toBeVisible();
  expect(requests).toBe(1);
});

for (const scenario of ["missing", "malformed", "partial"] as const) {
  test(`${scenario} runtime JSON preserves a usable bundled node`, async ({
    page,
  }) => {
    const warnings: string[] = [];
    page.on("console", message => {
      if (message.type() === "warning") warnings.push(message.text());
    });
    await page.route("**/config.json", route => {
      if (scenario === "partial")
        return route.fulfill({ json: { source: { commitsPerPage: 12 } } });
      return route.fulfill({
        status: scenario === "missing" ? 404 : 200,
        contentType: "text/plain",
        body: scenario === "missing" ? "Not found" : "{",
      });
    });
    await page.goto("/");
    await expect(
      page.getByText("source-browsing", { exact: true }).first(),
    ).toBeVisible();
    await page.goto(sourceBrowsingUrl);
    await page.reload();
    await expect(page).toHaveURL(sourceBrowsingUrl);
    await expect(page.getByText(".hidden", { exact: true })).toBeVisible();
    if (scenario !== "partial") {
      expect(
        warnings.some(message =>
          message.includes("using built-in fallback config"),
        ),
      ).toBe(true);
    }
  });
}

test("runtime public explorer config preserves share links and local routing", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.route("**/config.json", route =>
    route.fulfill({
      json: {
        nodes: {
          fallbackPublicExplorer:
            "https://seed.weforge.build/nodes/$host/$rid$path",
        },
        preferredSeeds: [{ hostname: "localhost", port: 8081, scheme: "http" }],
      },
    }),
  );
  await page.goto(sourceBrowsingUrl);
  await page.evaluate(() => navigator.clipboard.writeText(""));

  try {
    await expect(page.getByText(".hidden", { exact: true })).toBeVisible();
    await page
      .getByRole("button", { name: "Copy link", exact: true })
      .first()
      .click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      `https://seed.weforge.build${sourceBrowsingUrl}`,
    );

    await page.goto(`${cobUrl}/issues`);
    await page.locator(".issue-teaser").getByRole("link").first().click();
    await expect(page).toHaveURL(/\/issues\/[0-9a-f]{40}$/);
    const detailPath = new URL(page.url()).pathname;
    await expect(
      page.getByRole("button", { name: "Copy link", exact: true }),
    ).toHaveCount(1);
    await page.getByRole("button", { name: "Copy link", exact: true }).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      `https://seed.weforge.build${detailPath}`,
    );

    await page.goto(detailPath);
    await page.reload();
    await expect(page).toHaveURL(detailPath);
    await expect(
      page.getByText("This is a description", { exact: false }),
    ).toBeVisible();
  } finally {
    await page.evaluate(() => navigator.clipboard.writeText(""));
  }
});
