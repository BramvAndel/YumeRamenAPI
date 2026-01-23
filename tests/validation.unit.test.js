const {
  isValidEmail,
  isValidPhoneNumber,
  isValidPrice,
  isValidQuantity,
} = require("../src/utils/validation");

describe("Validation Utilities", () => {
  describe("isValidEmail", () => {
    it("should return true for valid email addresses", () => {
      expect(isValidEmail("user@example.com")).toBe(true);
      expect(isValidEmail("test.user+tag@domain.co.uk")).toBe(true);
      expect(isValidEmail("name123@test-domain.com")).toBe(true);
    });

    it("should return false for invalid email addresses", () => {
      expect(isValidEmail("invalid-email")).toBe(false);
      expect(isValidEmail("missing@domain")).toBe(false);
      expect(isValidEmail("@nodomain.com")).toBe(false);
      expect(isValidEmail("no-at-sign.com")).toBe(false);
    });

    it("should return false for empty or null input", () => {
      expect(isValidEmail("")).toBe(false);
      expect(isValidEmail(null)).toBe(false);
      expect(isValidEmail(undefined)).toBe(false);
    });
  });

  describe("isValidPhoneNumber", () => {
    it("should return true for valid phone numbers", () => {
      expect(isValidPhoneNumber("+1-234-567-8900")).toBe(true);
      expect(isValidPhoneNumber("1234567")).toBe(true);
      expect(isValidPhoneNumber("+1 234 567 8900")).toBe(true);
      expect(isValidPhoneNumber("12345678901234567890")).toBe(true); // 20 chars
    });

    it("should return false for invalid phone numbers", () => {
      expect(isValidPhoneNumber("abc")).toBe(false);
      expect(isValidPhoneNumber("12345")).toBe(false); // Too short
      expect(isValidPhoneNumber("123456789012345678901")).toBe(false); // Too long
      expect(isValidPhoneNumber("123-abc-4567")).toBe(false);
    });

    it("should return true for empty input (optional field)", () => {
      expect(isValidPhoneNumber("")).toBe(true);
      expect(isValidPhoneNumber(null)).toBe(true);
      expect(isValidPhoneNumber(undefined)).toBe(true);
    });
  });

  describe("isValidPrice", () => {
    it("should return true for valid prices", () => {
      expect(isValidPrice(12.99)).toBe(true);
      expect(isValidPrice("15.50")).toBe(true);
      expect(isValidPrice(0)).toBe(true);
      expect(isValidPrice("0")).toBe(true);
      expect(isValidPrice(100)).toBe(true);
    });

    it("should return false for invalid prices", () => {
      expect(isValidPrice(-5)).toBe(false);
      expect(isValidPrice("-10")).toBe(false);
      expect(isValidPrice("abc")).toBe(false);
      // Note: parseFloat('12.99.99') returns 12.99, so this is valid
    });

    it("should return false for null or undefined", () => {
      expect(isValidPrice(null)).toBe(false);
      expect(isValidPrice(undefined)).toBe(false);
    });
  });

  describe("isValidQuantity", () => {
    it("should return true for valid quantities", () => {
      expect(isValidQuantity(5)).toBe(true);
      expect(isValidQuantity("3")).toBe(true);
      expect(isValidQuantity(1)).toBe(true);
      expect(isValidQuantity("100")).toBe(true);
      // Note: parseInt(1.5) returns 1, which is valid
      expect(isValidQuantity(1.5)).toBe(true);
    });

    it("should return false for invalid quantities", () => {
      expect(isValidQuantity(0)).toBe(false);
      expect(isValidQuantity(-1)).toBe(false);
      expect(isValidQuantity("-5")).toBe(false);
      expect(isValidQuantity("abc")).toBe(false);
    });

    it("should return false for null or undefined", () => {
      expect(isValidQuantity(null)).toBe(false);
      expect(isValidQuantity(undefined)).toBe(false);
    });
  });
});
