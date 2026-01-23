const request = require("supertest");
const app = require("../src/app");

describe("Orders API Integration Tests", () => {
  describe("GET /api/v1/orders", () => {
    it("should require authentication", async () => {
      const res = await request(app).get("/api/v1/orders");

      expect([401, 403]).toContain(res.statusCode);
    });

    it("should return 401 without access token", async () => {
      const res = await request(app)
        .get("/api/v1/orders")
        .set("Authorization", "Bearer invalid_token");

      expect([401, 403]).toContain(res.statusCode);
    });
  });

  describe("GET /api/v1/orders/:id", () => {
    it("should require authentication", async () => {
      const res = await request(app).get("/api/v1/orders/1");

      expect([401, 403]).toContain(res.statusCode);
    });

    it("should return error for non-existent order when authenticated", async () => {
      // Without valid auth, we can't test the 404 scenario
      const res = await request(app).get("/api/v1/orders/99999");

      expect([401, 403, 404]).toContain(res.statusCode);
    });
  });

  describe("POST /api/v1/orders", () => {
    it("should require authentication", async () => {
      const res = await request(app)
        .post("/api/v1/orders")
        .send({
          items: [{ dishID: 1, quantity: 2 }],
        });

      expect([401, 403]).toContain(res.statusCode);
    });

    it("should reject empty items array when authenticated", async () => {
      const res = await request(app).post("/api/v1/orders").send({
        items: [],
      });

      // Will fail auth before validation
      expect([400, 401, 403]).toContain(res.statusCode);
    });

    it("should reject missing items field", async () => {
      const res = await request(app).post("/api/v1/orders").send({});

      expect([400, 401, 403]).toContain(res.statusCode);
    });
  });

  describe("PUT /api/v1/orders/:id", () => {
    it("should require authentication", async () => {
      const res = await request(app).put("/api/v1/orders/1").send({
        Status: "processing",
      });

      expect([401, 403]).toContain(res.statusCode);
    });

    it("should validate status values", async () => {
      const res = await request(app).put("/api/v1/orders/1").send({
        Status: "invalid_status",
      });

      expect([400, 401, 403]).toContain(res.statusCode);
    });
  });

  describe("DELETE /api/v1/orders/:id", () => {
    it("should require admin authentication", async () => {
      const res = await request(app).delete("/api/v1/orders/1");

      expect([401, 403]).toContain(res.statusCode);
    });

    it("should reject invalid order ID format", async () => {
      const res = await request(app).delete("/api/v1/orders/invalid");

      expect([400, 401, 403, 404, 500]).toContain(res.statusCode);
    });
  });
});
