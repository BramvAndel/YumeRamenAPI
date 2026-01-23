const authController = require("../src/controllers/authController");
const dishesController = require("../src/controllers/dishesController");
const ordersController = require("../src/controllers/ordersController");
const userController = require("../src/controllers/userController");

describe("Controllers Unit Tests", () => {
  describe("Auth Controller", () => {
    it("should have a login function", () => {
      expect(typeof authController.login).toBe("function");
    });

    it("should have a refreshToken function", () => {
      expect(typeof authController.refreshToken).toBe("function");
    });

    it("should have a logout function", () => {
      expect(typeof authController.logout).toBe("function");
    });

    it("login should accept req and res parameters", () => {
      expect(authController.login.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe("Dishes Controller", () => {
    it("should have a getAllDishes function", () => {
      expect(typeof dishesController.getAllDishes).toBe("function");
    });

    it("should have a getDishById function", () => {
      expect(typeof dishesController.getDishById).toBe("function");
    });

    it("should have a createDish function", () => {
      expect(typeof dishesController.createDish).toBe("function");
    });

    it("should have an updateDish function", () => {
      expect(typeof dishesController.updateDish).toBe("function");
    });

    it("should have a deleteDish function", () => {
      expect(typeof dishesController.deleteDish).toBe("function");
    });

    it("all controller methods should accept req and res", () => {
      expect(dishesController.getAllDishes.length).toBeGreaterThanOrEqual(2);
      expect(dishesController.getDishById.length).toBeGreaterThanOrEqual(2);
      expect(dishesController.createDish.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe("Orders Controller", () => {
    it("should have a getAllOrders function", () => {
      expect(typeof ordersController.getAllOrders).toBe("function");
    });

    it("should have a getOrderById function", () => {
      expect(typeof ordersController.getOrderById).toBe("function");
    });

    it("should have a createOrder function", () => {
      expect(typeof ordersController.createOrder).toBe("function");
    });

    it("should have an updateOrder function", () => {
      expect(typeof ordersController.updateOrder).toBe("function");
    });

    it("should have a deleteOrder function", () => {
      expect(typeof ordersController.deleteOrder).toBe("function");
    });

    it("all controller methods should accept req and res", () => {
      expect(ordersController.getAllOrders.length).toBeGreaterThanOrEqual(2);
      expect(ordersController.createOrder.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe("User Controller", () => {
    it("should have a getAllUsers function", () => {
      expect(typeof userController.getAllUsers).toBe("function");
    });

    it("should have a getUserById function", () => {
      expect(typeof userController.getUserById).toBe("function");
    });

    it("should have a createUser function", () => {
      expect(typeof userController.createUser).toBe("function");
    });

    it("should have an updateUser function", () => {
      expect(typeof userController.updateUser).toBe("function");
    });

    it("should have a deleteUser function", () => {
      expect(typeof userController.deleteUser).toBe("function");
    });

    it("all controller methods should accept req and res", () => {
      expect(userController.getAllUsers.length).toBeGreaterThanOrEqual(2);
      expect(userController.getUserById.length).toBeGreaterThanOrEqual(2);
      expect(userController.createUser.length).toBeGreaterThanOrEqual(2);
    });
  });
});
