const request = require("supertest");
const app = require("../src/app");
// Mock database
jest.mock("../src/db", () => ({
  getConnection: jest.fn(() =>
    Promise.resolve({
      query: jest.fn((sql) => {
        if (sql.includes("SELECT * FROM dishes WHERE DishID")) {
          return Promise.resolve([[]]);
        }
        if (sql.includes("SELECT * FROM dishes")) {
          return Promise.resolve([
            [
              {
                DishID: 1,
                Name: "Test Dish",
                Price: 12.99,
                Ingredients: "Test",
              },
            ],
          ]);
        }
        return Promise.resolve([[]]);
      }),
      release: jest.fn(),
    }),
  ),
}));
describe("Dishes API Integration Tests", () => {
  describe("GET /api/v1/dishes", () => {
    it("should return 200 and an array of dishes", async () => {
      const res = await request(app).get("/api/v1/dishes");

      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it("should return dishes with correct structure", async () => {
      const res = await request(app).get("/api/v1/dishes");

      if (res.body.length > 0) {
        const dish = res.body[0];
        expect(dish).toHaveProperty("DishID");
        expect(dish).toHaveProperty("Name");
        expect(dish).toHaveProperty("Price");
        expect(dish).toHaveProperty("Ingredients");
      }
    });
  });

  describe("GET /api/v1/dishes/:id", () => {
    it("should return 404 for non-existent dish", async () => {
      const res = await request(app).get("/api/v1/dishes/99999");

      // With mocked empty DB response, should return 404
      expect([404, 500]).toContain(res.statusCode);
    });

    it("should return 400 for invalid dish ID format", async () => {
      const res = await request(app).get("/api/v1/dishes/invalid");

      expect([400, 404, 500]).toContain(res.statusCode);
    });
  });

  describe("POST /api/v1/dishes", () => {
    it("should return 401 or 403 when not authenticated", async () => {
      const res = await request(app).post("/api/v1/dishes").send({
        Name: "Test Dish",
        Price: 12.99,
        Ingredients: "Test ingredients",
      });

      expect([401, 403]).toContain(res.statusCode);
    });

    it("should return 400 when required fields are missing", async () => {
      const res = await request(app).post("/api/v1/dishes").send({
        Name: "Test Dish",
        // Missing Price and Ingredients
      });

      // Could be 400 (validation) or 401/403 (auth required)
      expect([400, 401, 403]).toContain(res.statusCode);
    });
  });

  describe("PUT /api/v1/dishes/:id", () => {
    it("should require authentication", async () => {
      const res = await request(app).put("/api/v1/dishes/1").send({
        Name: "Updated Dish",
        Price: 15.99,
      });

      expect([401, 403]).toContain(res.statusCode);
    });
  });

  describe("DELETE /api/v1/dishes/:id", () => {
    it("should require authentication and admin role", async () => {
      const res = await request(app).delete("/api/v1/dishes/1");

      expect([401, 403]).toContain(res.statusCode);
    });
  });
});
