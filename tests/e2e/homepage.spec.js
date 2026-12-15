const { test, expect } = require("@playwright/test");

test.describe("Homepage", () => {
  test("loads with brand and primary navigation", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/jobzenter/i);
    await expect(page.getByRole("link", { name: /jobzenter logo/i })).toBeVisible();
    // Primary items without dropdowns are buttons that router.push
    await expect(page.getByRole("button", { name: /^courses$/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /^compiler$/i })).toBeVisible();
  });

  test("footer links are present", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer").first();
    await expect(footer).toBeVisible();
    await expect(
      footer.getByRole("link", { name: /courses we offer|privacy policy|terms/i }).first()
    ).toBeVisible();
  });
});
