const { test, expect } = require("@playwright/test");

test.describe("Courses", () => {
  test("courses listing page loads categories", async ({ page }) => {
    await page.goto("/courses");
    await expect(page.getByText(/fullstack development/i).first()).toBeVisible({
      timeout: 45_000,
    });
    await expect(page.getByText(/software testing/i).first()).toBeVisible({
      timeout: 45_000,
    });
  });

  test("category page lists courses and supports search", async ({ page }) => {
    await page.goto("/courses/fullstack-development");
    await expect(page.getByRole("heading", { name: /fullstack development/i })).toBeVisible();

    const search = page.getByRole("searchbox", { name: /search/i });
    await expect(search).toBeVisible();
    await search.fill("MERN");
    await expect(page.getByRole("heading", { name: /mern/i }).first()).toBeVisible();
  });

  test("category chips navigate between categories", async ({ page }) => {
    await page.goto("/courses/fullstack-development");
    await page.getByRole("link", { name: /^software testing$/i }).first().click();
    // Category links now resolve to the SEO landing URL (/software-testing-course-in-chennai)
    await expect(page).toHaveURL(
      /\/(courses\/software-testing|software-testing-course-in-chennai)/
    );
    await expect(page.getByRole("heading", { name: /software testing/i })).toBeVisible();
  });

  test("course detail page loads for a known slug", async ({ page }) => {
    await page.goto("/courses/mern-stack-development");
    await expect(page.getByRole("heading", { name: /mern/i }).first()).toBeVisible();
    await expect(page.getByRole("button", { name: /brochure|enroll|enquiry/i }).first()).toBeVisible();
  });
});
