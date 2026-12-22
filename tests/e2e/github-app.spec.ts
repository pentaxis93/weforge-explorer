import { expect, test } from "@tests/support/fixtures.js";

const fragment = "#manifest=%7B%22name%22%3A%22a-weforge%22%7D&state=00ff";

test("the button posts the manifest to GitHub", async ({ page }) => {
  await page.route("https://github.com/**", route =>
    route.fulfill({ contentType: "text/html", body: "GitHub" }),
  );
  await page.goto(`/github-app/${fragment}`);

  const [request] = await Promise.all([
    page.waitForRequest("https://github.com/**"),
    page.getByRole("button", { name: "Continue to GitHub" }).click(),
  ]);
  expect(request.method()).toBe("POST");
  expect(request.url()).toBe("https://github.com/settings/apps/new?state=00ff");
  expect(request.postData()).toBe(
    "manifest=%7B%22name%22%3A%22a-weforge%22%7D",
  );
});

test("the page loads from its own origin alone and stores nothing", async ({
  page,
  baseURL,
}) => {
  const urls: string[] = [];
  page.on("request", request => urls.push(request.url()));
  await page.goto(`/github-app/${fragment}`, { waitUntil: "networkidle" });
  await expect(
    page.getByRole("button", { name: "Continue to GitHub" }),
  ).toBeVisible();

  expect(urls[0]).toBe(`${baseURL}/github-app/`);
  expect(urls.length).toBeGreaterThan(1);
  for (const url of urls) {
    expect(new URL(url).origin).toBe(baseURL);
  }
  expect(await page.context().storageState()).toEqual({
    cookies: [],
    origins: [],
  });
  expect(await page.evaluate(() => sessionStorage.length)).toBe(0);
});

test("each link opened in the same tab replaces the last", async ({ page }) => {
  const button = page.getByRole("button", { name: "Continue to GitHub" });
  const form = page.locator("form");
  const manifest = page.locator("input[name=manifest]");

  await page.goto("/github-app/");
  await expect(
    page.getByText("It needs the link your factory makes"),
  ).toBeVisible();
  await expect(button).toBeHidden();

  await page.goto(`/github-app/${fragment}`);
  await expect(button).toBeVisible();

  await page.goto("/github-app/#manifest=%7B%22name%22%3A%22b%22%7D&state=11");
  await expect(form).toHaveAttribute(
    "action",
    "https://github.com/settings/apps/new?state=11",
  );
  await expect(manifest).toHaveValue('{"name":"b"}');

  await page.goto("/github-app/#manifest=%7B%22name");
  await expect(page.getByRole("alert")).toContainText(
    "This link cannot be used",
  );
  await expect(button).toBeHidden();
  await expect(form).not.toHaveAttribute("action");
  await expect(manifest).toHaveValue("");
});

test("a phone shows the button without scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/github-app/${fragment}`);
  await expect(
    page.getByRole("button", { name: "Continue to GitHub" }),
  ).toBeInViewport({ ratio: 1 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
