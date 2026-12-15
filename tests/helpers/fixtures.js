/**
 * Shared helpers for Jobzenter Playwright tests.
 * Prefer route mocking over hitting production integrations.
 */

/** Intercept brochure API — never send real Zen leads / emails in tests. */
async function mockBrochureApi(page, { status = 200, body } = {}) {
  await page.route("**/api/brochure", async (route) => {
    if (route.request().method() === "POST") {
      await route.fulfill({
        status,
        contentType: "application/json",
        body: JSON.stringify(
          body || {
            success: true,
            message: "Mock brochure success (test)",
            zen: false,
          }
        ),
      });
      return;
    }
    await route.continue();
  });
}

/** Intercept external enrollment API. */
async function mockEnrollmentApi(page, { status = 200, body } = {}) {
  await page.route("**/api/external-enrollment", async (route) => {
    if (route.request().method() === "POST") {
      await route.fulfill({
        status,
        contentType: "application/json",
        body: JSON.stringify(
          body || {
            success: true,
            message: "Mock enrollment success (test)",
            lead_id: "test-lead",
          }
        ),
      });
      return;
    }
    await route.continue();
  });
}

/** Block outbound EmailJS / analytics noise during contact tests. */
async function blockOutboundEmailProviders(page) {
  await page.route("**/*emailjs*", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ status: "mocked" }),
    });
  });
  await page.route("**/api.emailjs.com/**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ status: "mocked" }),
    });
  });
}

module.exports = {
  mockBrochureApi,
  mockEnrollmentApi,
  blockOutboundEmailProviders,
};
