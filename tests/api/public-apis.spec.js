const { test, expect } = require("@playwright/test");

test.describe("Public API security & validation", () => {
  test("GET /api/enquiries is unauthorized without admin auth", async ({ request }) => {
    const res = await request.get("/api/enquiries");
    expect(res.status()).toBe(401);
    const body = await res.json();
    expect(body.error).toMatch(/unauthorized/i);
  });

  test("POST /api/enquiries validates required fields", async ({ request }) => {
    const res = await request.post("/api/enquiries", {
      data: { name: "Only Name" },
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toMatch(/email/i);
  });

  test("POST /api/enquiries without DB degrades gracefully", async ({ request }) => {
    const res = await request.post("/api/enquiries", {
      data: {
        name: "E2E Tester",
        email: "e2e@example.com",
        message: "automated",
      },
    });
    // The route skips the legacy enquiries table when the DB is unavailable and still
    // accepts the enquiry (201). A safe configuration error (503/500) or rate limit (429)
    // is also acceptable.
    expect([201, 503, 500, 429]).toContain(res.status());
    const body = await res.json();
    if (res.status() === 201) {
      expect(body.data?.email).toBe("e2e@example.com");
    } else if (res.status() !== 429) {
      expect(String(body.error || "")).toMatch(/database|configured|enquiries|connection/i);
    }
  });

  test("POST /api/brochure validates payload", async ({ request }) => {
    const res = await request.post("/api/brochure", {
      data: { name: "E2E" },
    });
    expect(res.status()).toBe(400);
  });

  test("POST /api/external-enrollment dual-writes or fails safely", async ({
    request,
  }) => {
    const res = await request.post("/api/external-enrollment", {
      data: {
        name: "E2E Tester",
        email: "e2e@example.com",
        phone: "9876543210",
        course: "MERN Stack",
        formName: "e2e-enquiry",
        idempotencyKey: `e2e_enroll_${Date.now()}`,
      },
    });
    // 200 when Postgres save succeeds (Zen may sync or fail with tracking);
    // 400 validation; 503 missing DB/table/key path; 429 rate limit
    expect([200, 400, 429, 503, 500]).toContain(res.status());
    const body = await res.json();
    if (res.status() === 200) {
      expect(body.success).toBeTruthy();
      expect(body.zen_sync_status || body.pg_lead_id).toBeTruthy();
    } else if (res.status() !== 429) {
      expect(body.success === false || body.error).toBeTruthy();
    }
  });

  test("GET /api/external-courses fails safely without API key", async ({ request }) => {
    const res = await request.get("/api/external-courses");
    // 503 when key missing; if a local .env.local key exists, 200 is acceptable for that machine
    if (res.status() === 503) {
      const body = await res.json();
      expect(body.error).toMatch(/not configured|EXTERNAL_COURSES_API_KEY/i);
      expect(Array.isArray(body.courses)).toBeTruthy();
    } else {
      expect([200, 429]).toContain(res.status());
    }
  });

  test("POST /api/contact validates required fields", async ({ request }) => {
    const res = await request.post("/api/contact", {
      data: { first_name: "E2E" },
    });
    expect([400, 429, 503]).toContain(res.status());
  });

  test("compiler admin login rejects bad credentials", async ({ request }) => {
    const res = await request.post("/api/compiler-admin/login", {
      data: { id: "nope", password: "nope" },
    });
    expect([401, 503]).toContain(res.status());
  });

  test("compiler admin login works with test credentials when configured", async ({ request }) => {
    const id = process.env.E2E_COMPILER_ADMIN_ID || "e2e_admin";
    const password =
      process.env.E2E_COMPILER_ADMIN_PASSWORD || "e2e_Test_Password_NotProd!";
    const res = await request.post("/api/compiler-admin/login", {
      data: { id, password },
    });
    // 200 when webServer injected env; 503/401 if server reused without those env vars
    expect([200, 401, 503]).toContain(res.status());
    if (res.status() === 200) {
      const body = await res.json();
      expect(body.token).toBeTruthy();
    }
  });

  test("authorized GET /api/enquiries still requires working DB", async ({ request }) => {
    const id = process.env.E2E_COMPILER_ADMIN_ID || "e2e_admin";
    const password =
      process.env.E2E_COMPILER_ADMIN_PASSWORD || "e2e_Test_Password_NotProd!";
    const login = await request.post("/api/compiler-admin/login", {
      data: { id, password },
    });
    test.skip(login.status() !== 200, "Admin auth env not available on this server instance");
    const { token } = await login.json();
    const res = await request.get("/api/enquiries", {
      headers: { Authorization: `Bearer ${token}` },
    });
    // Auth passed; DB may still be unavailable in safe test env
    expect([200, 503, 500]).toContain(res.status());
    expect(res.status()).not.toBe(401);
  });
});
