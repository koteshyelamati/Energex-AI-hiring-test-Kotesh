module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  moduleNameMapper: {
    "^ioredis$": "<rootDir>/__mocks__/ioredis.ts",
    "^mysql2/promise$": "<rootDir>/__mocks__/mysql2/promise.ts",
  },
};
