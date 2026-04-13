import { test, expect } from "@playwright/test";

const catalogJson = JSON.stringify({
  items: [
    {
      id: 1,
      title: "E2E Course",
      slug: "e2e-course",
      description: "Desc",
      price: "10.00",
      currency: "INR",
      category: "ACCA",
      tags: [],
      thumbnail_url: null,
      is_enrolled: false,
    },
  ],
  total: 1,
  page: 1,
  page_size: 6,
  total_pages: 1,
});

async function mockApi(page: import("@playwright/test").Page): Promise<void> {
  await page.route(/127\.0\.0\.1:18080\/api\/v1\/.*/, async (route) => {
    const url = route.request().url();
    if (url.includes("/auth/me")) {
      await route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({ error: { message: "Unauthorized" } }),
      });
      return;
    }
    if (url.includes("/courses") && url.includes("page_size=6")) {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: catalogJson,
      });
      return;
    }
    await route.fulfill({
      status: 404,
      contentType: "application/json",
      body: JSON.stringify({ error: { message: "unmocked e2e route" } }),
    });
  });
}

test.describe("marketing shell", () => {
  test("home hero is visible (regression: not a blank blue screen)", async ({ page }) => {
    await mockApi(page);
    await page.goto("/");
    const hero = page.getByRole("heading", { name: /master acca/i });
    await expect(hero).toBeVisible();
    await expect(hero).toHaveCSS("opacity", /1|0\.99|0\.9[0-9]/);
    await expect(page.getByRole("heading", { name: /popular courses/i })).toBeVisible();
  });

  test("unknown path shows 404", async ({ page }) => {
    await mockApi(page);
    await page.goto("/this-route-does-not-exist");
    await expect(page.getByRole("heading", { name: /page not found/i })).toBeVisible();
  });
});
