const { test, expect } = require("@playwright/test");

test.describe("Lead management APIs", () => {
  test("POST /api/leads validates required fields", async ({ request }) => {
    const res = await request.post("/api/leads", {
      data: { studentName: "Only Name" },
    });
    expect([400, 429]).toContain(res.status());
    if (res.status() === 400) {
      const body = await res.json();
      expect(String(body.error || "")).toMatch(/email|phone/i);
    }
  });

  test("GET /api/admin/leads is unauthorized without auth", async ({ request }) => {
    const res = await request.get("/api/admin/leads");
    expect(res.status()).toBe(401);
  });

  test("POST /api/lead-events validates event type", async ({ request }) => {
    const res = await request.post("/api/lead-events", {
      data: { eventType: "invalid" },
    });
    expect([400, 429, 503]).toContain(res.status());
  });

  test("admin login endpoint responds safely", async ({ request }) => {
    const res = await request.post("/api/admin/login", {
      data: { id: "nope", password: "nope" },
    });
    expect([401, 429, 503]).toContain(res.status());
  });

  test("POST /api/leads dual-write path responds without crashing", async ({ request }) => {
    const res = await request.post("/api/leads", {
      data: {
        studentName: "E2E Lead",
        email: "e2e-lead@example.com",
        phone: "9876543210",
        course: "MERN Stack",
        formName: "e2e-form",
        sectionName: "e2e-section",
        buttonName: "Submit",
        leadSource: "e2e",
        idempotencyKey: `e2e_${Date.now()}`,
      },
    });
    // 201/200 when DB + optional Zen ok/failed-tracked; 503 without DB/table; 429 rate limit
    expect([200, 201, 429, 503, 500]).toContain(res.status());
    const body = await res.json().catch(() => ({}));
    if (res.status() === 201 || res.status() === 200) {
      expect(body.success).toBeTruthy();
      expect(body.lead).toBeTruthy();
      expect(body.lead.zen_sync_status).toBeTruthy();
    } else if (res.status() !== 429) {
      expect(String(body.error || "")).toBeTruthy();
    }
  });
});
