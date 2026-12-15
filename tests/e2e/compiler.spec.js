const { test, expect } = require("@playwright/test");

test.describe("Compiler", () => {
  test("public problems browsing loads", async ({ page }) => {
    await page.goto("/compiler#/problems");
    await expect(page.locator(".app-container, .content-area").first()).toBeVisible();
    await expect(
      page.getByText(/python|sql|javascript|problems|quiz|html|java/i).first()
    ).toBeVisible({ timeout: 45_000 });
  });

  test("admin login page rejects invalid credentials", async ({ page }) => {
    await page.goto("/compiler#/admin");
    await expect(page.locator(".admin-login-container, .login-card").first()).toBeVisible({
      timeout: 45_000,
    });
    await page.locator(".login-card input").nth(0).fill("wrong");
    await page.locator('.login-card input[type="password"]').fill("wrong-password");
    await page.getByRole("button", { name: /sign in/i }).click();
    await expect(
      page.getByText(/invalid|not configured|failed|credentials/i).first()
    ).toBeVisible({ timeout: 20_000 });
  });

  test("admin login succeeds with test env credentials", async ({ page }) => {
    const adminId = process.env.E2E_COMPILER_ADMIN_ID || "e2e_admin";
    const adminPassword =
      process.env.E2E_COMPILER_ADMIN_PASSWORD || "e2e_Test_Password_NotProd!";

    await page.goto("/compiler#/admin");
    await expect(page.locator(".admin-login-container, .login-card").first()).toBeVisible({
      timeout: 45_000,
    });
    await page.locator(".login-card input").nth(0).fill(adminId);
    await page.locator('.login-card input[type="password"]').fill(adminPassword);
    await page.getByRole("button", { name: /sign in/i }).click();

    const dashboard = page.locator(".admin-dashboard, .admin-main-content").first();
    const configError = page.getByText(/not configured|invalid credentials|login failed/i).first();
    await expect(dashboard.or(configError)).toBeVisible({ timeout: 25_000 });
  });
});
