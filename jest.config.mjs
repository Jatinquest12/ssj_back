export default {
  testEnvironment: 'node',
  roots: ['<rootDir>/dist-test/src'],
  testMatch: ['**/*.spec.js'],
  moduleNameMapper: {
    '^vitest$': '<rootDir>/test/vitest-shim.mjs',
  },
  transform: {},
};
