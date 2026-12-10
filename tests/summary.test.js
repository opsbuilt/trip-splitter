// Tests for the "Copy summary" text. Run all tests with:  npm test

import { test } from "node:test";
import assert from "node:assert/strict";
import { buildSummary } from "../summary.js";
import { calculateBalances, settleUp } from "../settle.js";

function summaryFor(people, expenses) {
  const balances = calculateBalances(people, expenses);
  return buildSummary({ people, expenses, balances, transfers: settleUp(balances) });
}

const person = (id) => ({ id, name: id });
const expense = (amountCents, paidBy, sharedBy) => ({
  id: `${paidBy}-${amountCents}`,
  description: "x",
  amountCents,
  paidBy,
  sharedBy,
});

test("summary for the SCOPE.md test trip", () => {
  const people = ["Alex", "Ben", "Max", "Nora", "Tom"].map(person);
  const all = people.map((p) => p.id);
  const expenses = [
    expense(12000, "Max", all),
    expense(6450, "Alex", all),
    expense(9000, "Ben", ["Alex", "Ben", "Max"]),
    expense(10000, "Max", all),
    expense(3740, "Nora", ["Nora", "Tom"]),
  ];

  assert.equal(
    summaryFor(people, expenses),
    [
      "Trip Splitter summary",
      "Total spent: €411.90 (5 expenses)",
      "",
      "Balances:",
      "Alex: owes €22.40",
      "Ben: gets back €3.10",
      "Max: gets back €133.10",
      "Nora: owes €38.20",
      "Tom: owes €75.60",
      "",
      "To settle up:",
      "1. Tom pays Max €75.60",
      "2. Nora pays Max €38.20",
      "3. Alex pays Max €19.30",
      "4. Alex pays Ben €3.10",
    ].join("\n")
  );
});

test("summary when everyone is already even", () => {
  const people = ["A", "B"].map(person);
  const expenses = [expense(1000, "A", ["A", "B"]), expense(1000, "B", ["A", "B"])];
  const text = summaryFor(people, expenses);
  assert.match(text, /Total spent: €20\.00 \(2 expenses\)/);
  assert.match(text, /A: settled\nB: settled/);
  assert.match(text, /Everyone is settled up\. No transfers needed\.$/);
});

test("summary includes the trip name when there is one", () => {
  const people = ["A", "B"].map(person);
  const expenses = [expense(500, "A", ["A", "B"])];
  const balances = calculateBalances(people, expenses);
  const text = buildSummary({ tripName: "  Beach weekend ", people, expenses, balances, transfers: settleUp(balances) });
  assert.match(text, /^Trip Splitter summary: Beach weekend\n/);
});

test("summary says '1 expense', not '1 expenses'", () => {
  const people = ["A", "B"].map(person);
  assert.match(summaryFor(people, [expense(500, "A", ["A", "B"])]), /\(1 expense\)/);
});
