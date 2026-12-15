const { test, expect } = require("@playwright/test");

test.describe.configure({ mode: "serial" });

test.describe("Rate limiting", () => {
  test("POST /api/enquiries eventually returns 429 under burst traffic", async ({
    request,
  }) => {
    const statuses = [];
    for (let i = 0; i < 14; i += 1) {
      const res = await request.post("/api/enquiries", {
        data: {
          name: `Burst ${i}`,
          email: `burst${i}@example.com`,
        },
      });
      statuses.push(res.status());
    }
    expect(statuses.some((s) => s === 429)).toBeTruthy();
  });
});
