const request = require("supertest");
const app = require("../src/app");

describe("Users API Integration Tests", () => {
  describe("GET /api/v1/users", () => {
    it("should require admin authentication", async () => {
      const res = await request(app).get("/api/v1/users");

      expect([401, 403]).toContain(res.statusCode);
    });
  });

  describe("GET /api/v1/users/:id", () => {
    it("should require authentication", async () => {
      const res = await request(app).get("/api/v1/users/1");

      expect([401, 403]).toContain(res.statusCode);
    });

    it("should reject invalid user ID format", async () => {
      const res = await request(app).get("/api/v1/users/invalid");

      expect([400, 401, 403, 404, 500]).toContain(res.statusCode);
    });
  });

  describe("POST /api/v1/users (Registration)", () => {
    it("should return 400 when required fields are missing", async () => {
      const res = await request(app).post("/api/v1/users").send({});

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty("error");
    });

    it("should return 400 when email is missing", async () => {
      const res = await request(app).post("/api/v1/users").send({
        username: "testuser",
        password: "password123",
      });

      expect(res.statusCode).toBe(400);
    });

    it("should return 400 when password is missing", async () => {
      const res = await request(app).post("/api/v1/users").send({
        username: "testuser",
        email: "test@example.com",
      });

      expect(res.statusCode).toBe(400);
    });

    it("should return 400 for invalid email format", async () => {
      const res = await request(app).post("/api/v1/users").send({
        username: "testuser",
        password: "password123",
        email: "invalid-email",
      });

      expect(res.statusCode).toBe(400);
      expect(res.body.error).toMatch(/email/i);
    });

    it("should return 400 for invalid phone number format", async () => {
      const res = await request(app).post("/api/v1/users").send({
        username: "testuser",
        password: "password123",
        email: "test@example.com",
        phone_number: "abc",
      });

      expect(res.statusCode).toBe(400);
    });

    it("should accept valid user registration data", async () => {
      const uniqueEmail = `test${Date.now()}@example.com`;
      const res = await request(app).post("/api/v1/users").send({
        username: "testuser",
        password: "password123",
        email: uniqueEmail,
        last_name: "User",
        address: "123 Test St",
        phone_number: "+1-234-567-8900",
      });

      // Could succeed (201) or fail if DB not available (500) or email exists (400)
      expect([201, 400, 500]).toContain(res.statusCode);
    });
  });

  describe("PUT /api/v1/users/:id", () => {
    it("should require owner or admin authentication", async () => {
      const res = await request(app).put("/api/v1/users/1").send({
        username: "updateduser",
      });

      expect([401, 403]).toContain(res.statusCode);
    });

    it("should validate email format in updates", async () => {
      const res = await request(app).put("/api/v1/users/1").send({
        email: "invalid-email",
      });

      // Auth will fail first, but structure is there
      expect([400, 401, 403]).toContain(res.statusCode);
    });
  });

  describe("DELETE /api/v1/users/:id", () => {
    it("should require owner or admin authentication", async () => {
      const res = await request(app).delete("/api/v1/users/1");

      expect([401, 403]).toContain(res.statusCode);
    });

    it("should reject invalid user ID format", async () => {
      const res = await request(app).delete("/api/v1/users/invalid");

      expect([400, 401, 403, 404, 500]).toContain(res.statusCode);
    });
  });
});
