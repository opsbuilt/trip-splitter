// Tests for the settle-up maths. Run all tests with:  npm test
// Each test() gives the code known inputs and checks the known right answer.

import { test } from "node:test";
import assert from "node:assert/strict";
import { splitEvenly, calculateBalances, settleUp } from "../settle.js";

// ---------- Helpers ----------

const sum = (numbers) => numbers.reduce((a, b) => a + b, 0);

function person(id) {
  return { id, name: id };
}

function expense(amountCents, paidBy, sharedBy) {
  return { id: `${paidBy}-${amountCents}`, description: "x", amountCents, paidBy, sharedBy };
}

// Apply the transfers to the balances: everyone must end at exactly 0.
function assertFullySettled(balances, transfers) {
  const left = new Map(balances.map((b) => [b.personId, b.balanceCents]));
  for (const t of transfers) {
    assert.ok(t.amountCents > 0, "every transfer is a positive amount");
    left.set(t.from, left.get(t.from) + t.amountCents);
    left.set(t.to, left.get(t.to) - t.amountCents);
  }
  for (const [personId, cents] of left) {
    assert.equal(cents, 0, `${personId} should end at 0`);
  }
}

// ---------- splitEvenly ----------

test("splitEvenly: an even split", () => {
  assert.deepEqual(splitEvenly(600, 3), [200, 200, 200]);
});

test("splitEvenly: €10 between 3 people gives the extra cent to the first", () => {
  assert.deepEqual(splitEvenly(1000, 3), [334, 333, 333]);
});

test("splitEvenly: 1 cent between 3 people", () => {
  assert.deepEqual(splitEvenly(1, 3), [1, 0, 0]);
});

test("splitEvenly: the parts always add up to the original amount", () => {
  for (let amount = 1; amount <= 500; amount++) {
    for (let count = 1; count <= 9; count++) {
      assert.equal(sum(splitEvenly(amount, count)), amount);
    }
  }
});

// ---------- The SCOPE.md test trip (worked out by hand) ----------

const trip = {
  people: ["Ana", "Bojan", "Marko", "Nina", "Tina"].map(person),
  expenses: [
    expense(12000, "Marko", ["Ana", "Bojan", "Marko", "Nina", "Tina"]), // Fuel (outbound)
    expense(6450, "Ana", ["Ana", "Bojan", "Marko", "Nina", "Tina"]), // Groceries
    expense(9000, "Bojan", ["Ana", "Bojan", "Marko"]), // Dinner
    expense(10000, "Marko", ["Ana", "Bojan", "Marko", "Nina", "Tina"]), // Fuel (return)
    expense(3740, "Nina", ["Nina", "Tina"]), // Lunch
  ],
};

test("test trip: paid, fair share and balance match the hand calculation", () => {
  const balances = calculateBalances(trip.people, trip.expenses);
  const table = balances.map((b) => [b.personId, b.paidCents, b.shareCents, b.balanceCents]);
  assert.deepEqual(table, [
    // person   paid   share  balance
    ["Ana", 6450, 8690, -2240],
    ["Bojan", 9000, 8690, 310],
    ["Marko", 22000, 8690, 13310],
    ["Nina", 3740, 7560, -3820],
    ["Tina", 0, 7560, -7560],
  ]);
});

test("test trip: balances add up to exactly zero", () => {
  const balances = calculateBalances(trip.people, trip.expenses);
  assert.equal(sum(balances.map((b) => b.balanceCents)), 0);
});

test("test trip: 4 transfers, matching the hand calculation", () => {
  const balances = calculateBalances(trip.people, trip.expenses);
  assert.deepEqual(settleUp(balances), [
    { from: "Tina", to: "Marko", amountCents: 7560 },
    { from: "Nina", to: "Marko", amountCents: 3820 },
    { from: "Ana", to: "Marko", amountCents: 1930 },
    { from: "Ana", to: "Bojan", amountCents: 310 },
  ]);
});

// ---------- Edge cases ----------

test("no expenses: everyone at zero, no transfers", () => {
  const balances = calculateBalances(["A", "B"].map(person), []);
  assert.deepEqual(balances.map((b) => b.balanceCents), [0, 0]);
  assert.deepEqual(settleUp(balances), []);
});

test("everyone paid their fair share: no transfers", () => {
  const people = ["A", "B"].map(person);
  const expenses = [expense(1000, "A", ["A", "B"]), expense(1000, "B", ["A", "B"])];
  assert.deepEqual(settleUp(calculateBalances(people, expenses)), []);
});

test("someone in no expense: balance 0 and not in any transfer", () => {
  const people = ["A", "B", "C"].map(person);
  const balances = calculateBalances(people, [expense(1000, "A", ["A", "B"])]);
  assert.equal(balances.find((b) => b.personId === "C").balanceCents, 0);
  assert.deepEqual(settleUp(balances), [{ from: "B", to: "A", amountCents: 500 }]);
});

test("€10 shared by 3: totals still balance to the cent", () => {
  const people = ["A", "B", "C"].map(person);
  const balances = calculateBalances(people, [expense(1000, "A", ["A", "B", "C"])]);
  assert.deepEqual(balances.map((b) => b.balanceCents), [666, -333, -333]);
  assertFullySettled(balances, settleUp(balances));
});

test("payer who didn't share the expense is owed all of it", () => {
  const people = ["A", "B", "C"].map(person);
  const balances = calculateBalances(people, [expense(900, "A", ["B", "C"])]);
  assert.deepEqual(balances.map((b) => b.balanceCents), [900, -450, -450]);
});

// ---------- Stress test: 500 random trips ----------

test("500 random trips: always settles exactly, never more than (people − 1) transfers", () => {
  // A simple repeatable random-number generator, so a failure can be reproduced.
  let seed = 42;
  const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const pick = (max) => Math.floor(random() * max);

  for (let round = 0; round < 500; round++) {
    const ids = Array.from({ length: 2 + pick(9) }, (_, i) => `P${i}`); // 2–10 people
    const people = ids.map(person);
    const expenses = Array.from({ length: 1 + pick(15) }, () => {
      const sharedBy = ids.filter(() => random() < 0.7);
      return expense(1 + pick(50000), ids[pick(ids.length)], sharedBy.length ? sharedBy : [ids[0]]);
    });

    const balances = calculateBalances(people, expenses);
    assert.equal(sum(balances.map((b) => b.balanceCents)), 0, `round ${round}: balances sum to 0`);

    const transfers = settleUp(balances);
    assert.ok(transfers.length <= ids.length - 1, `round ${round}: too many transfers`);
    assertFullySettled(balances, transfers);
  }
});
