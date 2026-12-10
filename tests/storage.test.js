// Tests for saving and loading the trip. Run all tests with:  npm test
// A fake storage object stands in for the browser's localStorage.

import { test } from "node:test";
import assert from "node:assert/strict";
import {
  loadTrip,
  saveTrip,
  clearTrip,
  emptyTrip,
  serialize,
  deserialize,
  STORAGE_KEY,
  BACKUP_KEY,
} from "../storage.js";

function fakeStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
  };
}

function brokenStorage() {
  const fail = () => {
    throw new Error("blocked");
  };
  return { getItem: fail, setItem: fail, removeItem: fail };
}

const sampleTrip = {
  tripName: "Beach weekend",
  people: [
    { id: "a", name: "Alex" },
    { id: "m", name: "Max" },
  ],
  expenses: [{ id: "e1", description: "Fuel", amountCents: 12000, paidBy: "m", sharedBy: ["a", "m"] }],
};

// Build saved text from the sample, with one change applied, to test the checks.
function savedWith(change) {
  const data = JSON.parse(serialize(sampleTrip));
  change(data);
  return JSON.stringify(data);
}

test("save then load gives back the same trip", () => {
  const storage = fakeStorage();
  assert.equal(saveTrip(storage, sampleTrip), true);
  assert.deepEqual(loadTrip(storage), { trip: sampleTrip, problem: null });
});

test("nothing saved yet: empty trip, no problem", () => {
  assert.deepEqual(loadTrip(fakeStorage()), { trip: emptyTrip(), problem: null });
});

test("clearTrip removes the saved trip", () => {
  const storage = fakeStorage();
  saveTrip(storage, sampleTrip);
  clearTrip(storage);
  assert.equal(storage.getItem(STORAGE_KEY), null);
});

test("damaged text: empty trip, reported as unreadable, and a backup copy is kept", () => {
  const storage = fakeStorage({ [STORAGE_KEY]: "{ this is not json" });
  assert.deepEqual(loadTrip(storage), { trip: emptyTrip(), problem: "unreadable", backedUp: true });
  assert.equal(storage.getItem(BACKUP_KEY), "{ this is not json");
});

test("data from a newer app version is backed up, not lost", () => {
  const future = JSON.stringify({ version: 2, somethingNew: true });
  const storage = fakeStorage({ [STORAGE_KEY]: future });
  assert.equal(loadTrip(storage).problem, "unreadable");
  assert.equal(storage.getItem(BACKUP_KEY), future);
});

test("backup that can't be written is reported, not crashed on", () => {
  const storage = fakeStorage({ [STORAGE_KEY]: "garbage" });
  storage.setItem = () => {
    throw new Error("full");
  };
  assert.deepEqual(loadTrip(storage), { trip: emptyTrip(), problem: "unreadable", backedUp: false });
});

test("blocked storage: load reports unavailable, save returns false", () => {
  assert.deepEqual(loadTrip(brokenStorage()), { trip: emptyTrip(), problem: "unavailable" });
  assert.equal(saveTrip(brokenStorage(), sampleTrip), false);
  assert.equal(clearTrip(brokenStorage()), false);
});

test("loaded data that breaks the app's rules is rejected", () => {
  const badChanges = {
    "wrong version": (d) => (d.version = 99),
    "amount as text": (d) => (d.expenses[0].amountCents = "12000"),
    "amount with decimals": (d) => (d.expenses[0].amountCents = 120.5),
    "negative amount": (d) => (d.expenses[0].amountCents = -100),
    "payer who doesn't exist": (d) => (d.expenses[0].paidBy = "zz"),
    "sharer who doesn't exist": (d) => (d.expenses[0].sharedBy = ["a", "zz"]),
    "nobody sharing": (d) => (d.expenses[0].sharedBy = []),
    "same person twice": (d) => (d.expenses[0].sharedBy = ["a", "a"]),
    "duplicate person id": (d) => d.people.push({ id: "a", name: "Other" }),
    "empty name": (d) => (d.people[0].name = "  "),
    "name too long": (d) => (d.people[0].name = "x".repeat(31)),
    "people not a list": (d) => (d.people = "Alex"),
    "trip name not text": (d) => (d.tripName = 42),
  };
  for (const [label, change] of Object.entries(badChanges)) {
    assert.equal(deserialize(savedWith(change)), null, label);
  }
});

test("extra unknown fields are ignored, not loaded", () => {
  const text = savedWith((d) => {
    d.people[0].isAdmin = true;
    d.somethingElse = "x";
  });
  assert.deepEqual(deserialize(text), sampleTrip);
});
