import 'reflect-metadata';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect } from 'expect';

// Load .env for e2e tests
const envPath = resolve(import.meta.dirname, '../.env');
if (existsSync(envPath)) {
  for (const rawLine of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    const val = line.slice(eqIdx + 1).trim();
    if (!(key in process.env)) process.env[key] = val;
  }
}

// Lightweight native ESM Vitest-compatible suite runner for Node when
// native .node addons (rolldown/oxlint) are blocked by Windows App Control.
const suites = [];
let currentSuite = null;

export const vitestExports = {
  describe(name, fn) {
    const suite = {
      name,
      beforeAll: [],
      afterAll: [],
      beforeEach: [],
      afterEach: [],
      tests: [],
    };
    suites.push(suite);
    const prev = currentSuite;
    currentSuite = suite;
    fn();
    currentSuite = prev;
  },
  beforeAll(fn) {
    currentSuite.beforeAll.push(fn);
  },
  afterAll(fn) {
    currentSuite.afterAll.push(fn);
  },
  beforeEach(fn) {
    currentSuite.beforeEach.push(fn);
  },
  afterEach(fn) {
    currentSuite.afterEach.push(fn);
  },
  it(name, fn) {
    currentSuite.tests.push({ name, fn });
  },
  expect,
  vi: { fn: () => () => {} },
};

// Register hook so `import ... from 'vitest'` resolves to our runner
import { registerHooks } from 'node:module';
globalThis.__SSJ_VITEST_RUNNER__ = vitestExports;
Object.assign(globalThis, vitestExports);
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'vitest') {
      return {
        shortCircuit: true,
        url: new URL('./vitest-node-bridge.mjs', import.meta.url).href,
      };
    }
    return nextResolve(specifier, context);
  },
});

await import('../dist-test/test/app.e2e-spec.js');
await import('../dist-test/test/core-flows.e2e-spec.js');

let passed = 0;
let failed = 0;

for (const suite of suites) {
  console.log(`\nSUITE: ${suite.name}`);
  try {
    for (const fn of suite.beforeAll) await fn();
    for (const t of suite.tests) {
      try {
        for (const fn of suite.beforeEach) await fn();
        await t.fn();
        for (const fn of suite.afterEach) await fn();
        passed++;
        console.log(`  PASS  ${t.name}`);
      } catch (err) {
        failed++;
        console.error(`  FAIL  ${t.name}`);
        console.error(err);
      }
    }
  } finally {
    for (const fn of suite.afterAll) {
      try {
        await fn();
      } catch (err) {
        console.error('afterAll error:', err);
      }
    }
  }
}

console.log(`\nE2E Summary: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
