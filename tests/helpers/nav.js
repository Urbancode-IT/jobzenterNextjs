async function waitForAppReady(page) {
  await page.waitForLoadState("domcontentloaded");
  await page.locator("body").waitFor({ state: "visible" });
  // Allow Next.js client hydration before clicking client-router buttons
  await page.waitForTimeout(500);
}

async function clickPrimaryNav(page, name) {
  await waitForAppReady(page);
  const btn = page.locator("nav, header, .navbar").getByRole("button", { name }).first();
  await expectVisible(btn);
  await btn.click({ force: true });
}

async function expectVisible(locator) {
  const { expect } = require("@playwright/test");
  await expect(locator).toBeVisible({ timeout: 20_000 });
}

module.exports = { waitForAppReady, clickPrimaryNav };
