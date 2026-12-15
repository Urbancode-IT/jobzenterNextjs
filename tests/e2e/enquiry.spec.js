const { test, expect } = require("@playwright/test");

test.describe("Enquiry form", () => {
  test("category Enroll Now opens enquiry modal and validates empty submit", async ({
    page,
  }) => {
    await page.goto("/full-stack-development-course-in-chennai");
    await page.getByRole("button", { name: /enroll now/i }).first().click();
    await expect(page.locator(".enquiry-modal, .modal, [class*='enquiry']").first()).toBeVisible({
      timeout: 15_000,
    });

    const submit = page.locator(
      '.enquiry-modal button[type="submit"], form button[type="submit"]'
    ).first();
    await submit.click();
    // Modal remains open after failed validation
    await expect(page.locator(".enquiry-modal, [class*='enquiry']").first()).toBeVisible();
  });

  test("enquiry modal accepts field input without calling production Zen", async ({
    page,
  }) => {
    await page.route("**/api/external-enrollment", async (route) => {
      if (route.request().method() === "POST") {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            success: true,
            message: "Mock enquiry success (test)",
            lead_id: "test-lead",
          }),
        });
        return;
      }
      await route.continue();
    });
    await page.route("**/api/external-courses", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          courses: [{ id: "CRS-TEST", name: "MERN Stack", type: "Development" }],
        }),
      });
    });

    await page.goto("/full-stack-development-course-in-chennai");
    await page.getByRole("button", { name: /enroll now/i }).first().click();
    await page.locator('input[name="name"]').fill("E2E Tester");
    await page.locator('input[name="email"]').fill("e2e.enquiry@example.com");
    await page.locator('input[name="phone"]').fill("9876543210");
    const mode = page.locator('select[name="mode"]');
    if (await mode.count()) {
      await mode.selectOption({ index: 1 });
    }
    await page.locator('button[type="submit"]').first().click();
    await expect(page.locator(".swal2-popup, .enquiry-modal, [class*='status']").first()).toBeVisible({
      timeout: 20_000,
    });
  });
});
