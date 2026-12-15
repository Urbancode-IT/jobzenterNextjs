const { test, expect } = require("@playwright/test");
const { mockBrochureApi } = require("../helpers/fixtures");

test.describe("Brochure workflow", () => {
  test("opens brochure modal and validates required fields", async ({ page }) => {
    await page.goto("/courses/mern-stack-development");
    await page.getByRole("button", { name: /get brochure|brochure/i }).first().click();
    await expect(page.getByRole("heading", { name: /get course brochure/i })).toBeVisible();

    await page.locator('form.brochure-grid-form button[type="submit"]').click();
    await expect(page.getByRole("heading", { name: /get course brochure/i })).toBeVisible();
    await expect(page.getByText(/required|select a mode|invalid/i).first()).toBeVisible();
  });

  test("submits brochure form via mocked API (no real lead/email)", async ({ page }) => {
    await mockBrochureApi(page);
    await page.goto("/courses/mern-stack-development");
    await page.getByRole("button", { name: /get brochure|brochure/i }).first().click();

    await page.locator('input[name="name"]').fill("E2E Tester");
    await page.locator('input[name="email"]').fill("e2e.tester@example.com");
    await page.locator('input[name="phone"]').fill("9876543210");
    await page.locator('input[name="pincode"]').fill("600001");
    await page.locator('input[name="course"]').fill("MERN Stack");
    await page.locator('select[name="mode"]').selectOption("Online");

    await page.locator('form.brochure-grid-form button[type="submit"]').click();
    await expect(page.locator(".swal2-popup")).toBeVisible({ timeout: 20_000 });
  });
});
