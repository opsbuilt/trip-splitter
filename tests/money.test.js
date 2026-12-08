// Tests for reading and showing money amounts. Run all tests with:  npm test

import { test } from "node:test";
import assert from "node:assert/strict";
import { parseAmount, formatCents, formatSignedCents, centsToInput } from "../money.js";

test("parseAmount: accepted formats become whole cents", () => {
  const cases = {
    "64.50": 6450,
    "64,50": 6450, // comma as decimal mark
    "64,5": 6450,
    "120": 12000,
    "€120": 12000,
    "120 €": 12000,
    " 12 ": 1200,
    "0.01": 1,
    "1000000": 100_000_000, // the maximum
  };
  for (const [typed, cents] of Object.entries(cases)) {
    assert.deepEqual(parseAmount(typed), { cents, error: null }, `typed "${typed}"`);
  }
});

test("parseAmount: rejected input gives an error and no amount", () => {
  for (const typed of ["", "   ", "abc", "0", "0.00", "-5", "1.234", "1,000.50", "12a", "1e3", "1000000.01"]) {
    const result = parseAmount(typed);
    assert.equal(result.cents, null, `typed "${typed}"`);
    assert.ok(result.error, `typed "${typed}" should give an error`);
  }
});

test("formatCents: shows euros with 2 decimals", () => {
  assert.equal(formatCents(6450), "€64.50");
  assert.equal(formatCents(5), "€0.05");
  assert.equal(formatCents(0), "€0.00");
  assert.equal(formatCents(-4200), "-€42.00");
});

test("formatSignedCents: plus sign only for positive balances", () => {
  assert.equal(formatSignedCents(310), "+€3.10");
  assert.equal(formatSignedCents(-2240), "-€22.40");
  assert.equal(formatSignedCents(0), "€0.00");
});

test("centsToInput: amount back into the form without the € sign", () => {
  assert.equal(centsToInput(12000), "120.00");
});
