import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';
const { evaluateWindow } = mod;

test('edge-ts-sliding-rate-limiter', () => {
  assert.equal(evaluateWindow(100, 20, 0.5, 100).allowed, true);
  assert.equal(evaluateWindow(100, 60, 0.5, 100).allowed, false);
});
