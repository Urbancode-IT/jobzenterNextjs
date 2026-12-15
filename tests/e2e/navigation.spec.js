const { test, expect } = require("@playwright/test");
const { waitForAppReady } = require("../helpers/nav");

test.describe("Navigation", () => {
  test("navbar Courses button opens courses page", async ({ page }) => {
    await page.goto("/");
    await waitForAppReady(page);
    await page.locator(".navbar, nav, header").getByRole("button", { name: /^courses$/i }).click();
    await expect(page).toHaveURL(/\/courses/, { timeout: 20_000 });
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
  });

  test("navbar Reach Us button opens contact page", async ({ page }) => {
    await page.goto("/");
    await waitForAppReady(page);
    await page.locator(".navbar, nav, header").getByRole("button", { name: /reach us/i }).click();
    await expect(page).toHaveURL(/\/reach-us/, { timeout: 20_000 });
  });

  test("navbar Compiler button opens compiler app", async ({ page }) => {
    await page.goto("/");
    await waitForAppReady(page);
    await page.locator(".navbar, nav, header").getByRole("button", { name: /^compiler$/i }).click();
    await expect(page).toHaveURL(/\/compiler/, { timeout: 20_000 });
  });
});
