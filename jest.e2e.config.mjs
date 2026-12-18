export default {
  testEnvironment: 'node',
  roots: ['<rootDir>/dist-test/test'],
  testMatch: ['**/*.e2e-spec.js'],
  moduleNameMapper: {
    '^vitest$': '<rootDir>/test/vitest-shim.mjs',
  },
  transform: {},
  testTimeout: 30000,
};
