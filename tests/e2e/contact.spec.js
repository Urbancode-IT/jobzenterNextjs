const { test, expect } = require("@playwright/test");
const { blockOutboundEmailProviders } = require("../helpers/fixtures");

async function fillContactForm(page, values) {
  const root = page.locator(".contact-form");
  const entries = [
    ["input[name='firstName']", values.firstName],
    ["input[name='lastName']", values.lastName],
    ["input[name='email']", values.email],
    ["input[name='phone']", values.phone],
    ["input[name='subject']", values.subject],
    ["textarea[name='message']", values.message],
  ];
  for (const [selector, value] of entries) {
    const field = root.locator(selector);
    await field.fill(value);
    await expect(field).toHaveValue(value);
  }
}

test.describe("Contact form", () => {
  test("shows validation when submitting empty form", async ({ page }) => {
    await blockOutboundEmailProviders(page);
    await page.goto("/reach-us");
    await page.locator(".contact-form").getByRole("button", { name: /send message/i }).click();
    await expect(page.locator(".swal2-popup")).toBeVisible();
    await expect(page.locator(".swal2-popup")).toContainText(/missing|required|fill/i);
  });

  test("rejects invalid email format", async ({ page }) => {
    await blockOutboundEmailProviders(page);
    await page.goto("/reach-us");
    await page.locator(".contact-form form").evaluate((el) => el.setAttribute("novalidate", "true"));
    await fillContactForm(page, {
      firstName: "E2E",
      lastName: "Tester",
      email: "not-an-email",
      phone: "9876543210",
      subject: "Test",
      message: "Hello from automated test",
    });
    await page.locator(".contact-form").getByRole("button", { name: /send message/i }).click();
    await expect(page.locator(".swal2-popup")).toBeVisible();
    await expect(page.locator(".swal2-popup")).toContainText(/invalid email|correct email format/i);
  });

  test("submits with mocked EmailJS (no real email)", async ({ page }) => {
    await blockOutboundEmailProviders(page);
    await page.route("**/api/contact", async (route) => {
      if (route.request().method() === "POST") {
        await route.fulfill({
          status: 201,
          contentType: "application/json",
          body: JSON.stringify({ success: true, message: "Mock contact saved" }),
        });
        return;
      }
      await route.continue();
    });
    await page.addInitScript(() => {
      window.emailjs = {
        init: () => {},
        send: async () => ({ status: 200, text: "OK" }),
      };
    });

    await page.goto("/reach-us");
    await page.locator(".contact-form form").evaluate((el) => el.setAttribute("novalidate", "true"));
    await fillContactForm(page, {
      firstName: "E2E",
      lastName: "Tester",
      email: "e2e.contact@example.com",
      phone: "9876543210",
      subject: "Automated test",
      message: "Safe mocked contact submission",
    });
    await page.locator(".contact-form").getByRole("button", { name: /send message/i }).click();
    await expect(page.locator(".swal2-popup")).toBeVisible({ timeout: 30_000 });
  });
});
