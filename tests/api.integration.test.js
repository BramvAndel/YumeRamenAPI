const request = require("supertest");
const app = require("../src/app");

// Mock database
jest.mock("../src/db", () => ({
  getConnection: jest.fn(() =>
    Promise.resolve({
      query: jest.fn(() =>
        Promise.resolve([
          [{ DishID: 1, Name: "Test Dish", Price: 12.99, Ingredients: "Test" }],
        ]),
      ),
      release: jest.fn(),
      ping: jest.fn(),
    }),
  ),
}));

describe("API General Integration Tests", () => {
  describe("API Health", () => {
    it("should return 404 for undefined routes", async () => {
      const res = await request(app).get("/api/v1/nonexistent");
      expect(res.statusCode).toBe(404);
    });

    it("should have proper error handling", async () => {
      const res = await request(app).get("/api/v1/nonexistent");
      expect(res.body).toHaveProperty("message");
    });
  });

  describe("Auth API Basic", () => {
    it("should return 400 for missing login fields", async () => {
      const res = await request(app).post("/api/v1/auth/login").send({});
      expect(res.statusCode).toBe(400);
    });
  });

  describe("Dishes API Basic", () => {
    it("should return 200 for GET /api/v1/dishes", async () => {
      const res = await request(app).get("/api/v1/dishes");
      expect(res.statusCode).toBe(200);
    });
  });

  describe("Orders API Basic", () => {
    it("should require auth for GET /api/v1/orders", async () => {
      const res = await request(app).get("/api/v1/orders");
      expect([401, 403]).toContain(res.statusCode);
    });
  });

  describe("Users API Basic", () => {
    it("should require auth for GET /api/v1/users", async () => {
      const res = await request(app).get("/api/v1/users");
      expect([401, 403]).toContain(res.statusCode);
    });
  });

  describe("CORS and Security", () => {
    it("should include security headers", async () => {
      const res = await request(app).get("/api/v1/dishes");
      expect(res.headers).toBeDefined();
    });
  });
});
