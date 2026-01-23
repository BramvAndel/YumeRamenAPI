const authService = require("../src/services/authService");
const dishesService = require("../src/services/dishesService");
const ordersService = require("../src/services/ordersService");
const userService = require("../src/services/userService");

// Mock database connection
jest.mock("../src/db", () => ({
  getConnection: jest.fn(),
}));

const { getConnection } = require("../src/db");

describe("Auth Service Unit Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Service Structure", () => {
    it("should export login function", () => {
      expect(typeof authService.login).toBe("function");
    });

    it("should export refreshAccessToken function", () => {
      expect(typeof authService.refreshAccessToken).toBe("function");
    });

    it("should export logout function", () => {
      expect(typeof authService.logout).toBe("function");
    });
  });

  describe("login validation", () => {
    it("should throw error when email is missing", async () => {
      await expect(authService.login("", "password")).rejects.toThrow(
        "Email and password are required",
      );
    });

    it("should throw error when password is missing", async () => {
      await expect(authService.login("test@example.com", "")).rejects.toThrow(
        "Email and password are required",
      );
    });

    it("should throw error for invalid email format", async () => {
      await expect(
        authService.login("invalid-email", "password"),
      ).rejects.toThrow("Invalid email format");
    });
  });
});

describe("Dishes Service Unit Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Service Structure", () => {
    it("should export getAllDishes function", () => {
      expect(typeof dishesService.getAllDishes).toBe("function");
    });

    it("should export getDishById function", () => {
      expect(typeof dishesService.getDishById).toBe("function");
    });

    it("should export createDish function", () => {
      expect(typeof dishesService.createDish).toBe("function");
    });

    it("should export updateDish function", () => {
      expect(typeof dishesService.updateDish).toBe("function");
    });

    it("should export deleteDish function", () => {
      expect(typeof dishesService.deleteDish).toBe("function");
    });
  });

  describe("createDish validation", () => {
    it("should throw error when required fields are missing", async () => {
      await expect(dishesService.createDish({})).rejects.toThrow(
        "Name, Price and Ingredients are required",
      );
    });

    it("should throw error for invalid price", async () => {
      const dishData = {
        Name: "Test Dish",
        Price: -10,
        Ingredients: "Test ingredients",
      };
      await expect(dishesService.createDish(dishData)).rejects.toThrow(
        "Invalid price format",
      );
    });
  });
});

describe("Orders Service Unit Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Service Structure", () => {
    it("should export an object", () => {
      expect(typeof ordersService).toBe("object");
    });

    it("should have getAllOrders function", () => {
      expect(typeof ordersService.getAllOrders).toBe("function");
    });

    it("should have getOrderById function", () => {
      expect(typeof ordersService.getOrderById).toBe("function");
    });

    it("should have createOrder function", () => {
      expect(typeof ordersService.createOrder).toBe("function");
    });
  });
});

describe("User Service Unit Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Service Structure", () => {
    it("should export getAllUsers function", () => {
      expect(typeof userService.getAllUsers).toBe("function");
    });

    it("should export getUserById function", () => {
      expect(typeof userService.getUserById).toBe("function");
    });

    it("should export createUser function", () => {
      expect(typeof userService.createUser).toBe("function");
    });

    it("should export updateUser function", () => {
      expect(typeof userService.updateUser).toBe("function");
    });

    it("should export deleteUser function", () => {
      expect(typeof userService.deleteUser).toBe("function");
    });
  });

  describe("createUser validation", () => {
    it("should throw error when required fields are missing", async () => {
      await expect(userService.createUser({})).rejects.toThrow(
        "Username, password, and email are required",
      );
    });

    it("should throw error for invalid email format", async () => {
      const userData = {
        username: "testuser",
        password: "password123",
        email: "invalid-email",
      };
      await expect(userService.createUser(userData)).rejects.toThrow(
        "Invalid email format",
      );
    });
  });
});
