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
  const people = ["Ana", "Bojan", "Marko", "Nina", "Tina"].map(person);
  const all = people.map((p) => p.id);
  const expenses = [
    expense(12000, "Marko", all),
    expense(6450, "Ana", all),
    expense(9000, "Bojan", ["Ana", "Bojan", "Marko"]),
    expense(10000, "Marko", all),
    expense(3740, "Nina", ["Nina", "Tina"]),
  ];

  assert.equal(
    summaryFor(people, expenses),
    [
      "Trip Splitter summary",
      "Total spent: €411.90 (5 expenses)",
      "",
      "Balances:",
      "Ana: owes €22.40",
      "Bojan: gets back €3.10",
      "Marko: gets back €133.10",
      "Nina: owes €38.20",
      "Tina: owes €75.60",
      "",
      "To settle up:",
      "1. Tina pays Marko €75.60",
      "2. Nina pays Marko €38.20",
      "3. Ana pays Marko €19.30",
      "4. Ana pays Bojan €3.10",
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
  const text = buildSummary({ tripName: "  Bled weekend ", people, expenses, balances, transfers: settleUp(balances) });
  assert.match(text, /^Trip Splitter summary: Bled weekend\n/);
});

test("summary says '1 expense', not '1 expenses'", () => {
  const people = ["A", "B"].map(person);
  assert.match(summaryFor(people, [expense(500, "A", ["A", "B"])]), /\(1 expense\)/);
});
