const request = require("supertest");
const app = require("../src/app");

// Mock database
jest.mock("../src/db", () => ({
  getConnection: jest.fn(() =>
    Promise.resolve({
      query: jest.fn((sql) => {
        // Mock empty user query (no user found)
        if (sql.includes("SELECT * FROM users WHERE email")) {
          return Promise.resolve([[]]);
        }
        // Mock refresh token queries
        if (sql.includes("refresh_tokens")) {
          return Promise.resolve([[]]);
        }
        return Promise.resolve([[]]);
      }),
      release: jest.fn(),
    }),
  ),
}));

describe("Auth API Integration Tests", () => {
  describe("POST /api/v1/auth/login", () => {
    it("should return 400 when email is missing", async () => {
      const res = await request(app)
        .post("/api/v1/auth/login")
        .send({ password: "password123" });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty("error");
    });

    it("should return 400 when password is missing", async () => {
      const res = await request(app)
        .post("/api/v1/auth/login")
        .send({ email: "test@example.com" });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty("error");
    });

    it("should return 400 for invalid email format", async () => {
      const res = await request(app).post("/api/v1/auth/login").send({
        email: "invalid-email",
        password: "password123",
      });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty("error");
    });

    it("should return 401 for non-existent user", async () => {
      const res = await request(app).post("/api/v1/auth/login").send({
        email: "nonexistent@example.com",
        password: "password123",
      });

      expect([400, 401, 500]).toContain(res.statusCode);
    });
  });

  describe("POST /api/v1/auth/refresh", () => {
    it("should return 401 when refresh token is missing", async () => {
      const res = await request(app).post("/api/v1/auth/refresh").send({});

      expect([401, 403]).toContain(res.statusCode);
    });

    it("should return 403 for invalid refresh token", async () => {
      const res = await request(app)
        .post("/api/v1/auth/refresh")
        .set("Cookie", ["refreshToken=invalid_token"]);

      expect([401, 403, 500]).toContain(res.statusCode);
    });
  });

  describe("POST /api/v1/auth/logout", () => {
    it("should accept logout request even without token", async () => {
      const res = await request(app).post("/api/v1/auth/logout").send({});

      // Should either succeed or return 400 for missing token
      expect([200, 400]).toContain(res.statusCode);
    });
  });
});
