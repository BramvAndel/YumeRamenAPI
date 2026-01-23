// Test setup file
// This runs before each test suite

// Set test environment variables
process.env.NODE_ENV = "test";
process.env.PORT = "3001";
process.env.DB_HOST = "localhost";
process.env.DB_USER = "test_user";
process.env.DB_PASSWORD = "test_password";
process.env.DB_NAME = "test_db";
process.env.DB_POOL_SIZE = "5";
process.env.JWT_SECRET = "test_jwt_secret_key_12345";
process.env.REFRESH_TOKEN_SECRET = "test_refresh_token_secret_key_12345";
process.env.MAX_MB_FILE_SIZE = "5";
process.env.FRONTEND_URL = "http://localhost:3000";

// Increase test timeout for integration tests
jest.setTimeout(10000);

// Mock console methods to reduce noise during tests (optional)
global.console = {
  ...console,
  // Uncomment to suppress logs during tests
  // log: jest.fn(),
  // error: jest.fn(),
  // warn: jest.fn(),
};
