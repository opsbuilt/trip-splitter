// expenses.js: the rules for expenses. Like people.js, no page code here.
//
// An expense looks like:
//   { id, description: "Fuel", amountCents: 12000, paidBy: personId, sharedBy: [personId, ...] }
//
// People are stored by id, not by name, so renaming someone
// automatically updates every expense they're part of.

import { parseAmount } from "./money.js";

export const MAX_DESCRIPTION_LENGTH = 50;

function cleanText(raw) {
  return String(raw ?? "").trim().replace(/\s+/g, " ");
}

// Check the form input and build an expense. Returns { expense, error }.
// input = { description, amount (typed text), paidBy, sharedBy: [ids] }
export function buildExpense(input, people, id) {
  const description = cleanText(input.description);
  if (description === "") {
    return { expense: null, error: "Please enter a description, e.g. Fuel." };
  }
  if (description.length > MAX_DESCRIPTION_LENGTH) {
    return { expense: null, error: `Descriptions can be at most ${MAX_DESCRIPTION_LENGTH} characters.` };
  }

  const amount = parseAmount(input.amount);
  if (amount.error) {
    return { expense: null, error: amount.error };
  }

  const personIds = people.map((p) => p.id);
  if (!personIds.includes(input.paidBy)) {
    return { expense: null, error: "Choose who paid." };
  }

  // Keep the people list's order and ignore anyone who no longer exists.
  const sharedBy = personIds.filter((pid) => input.sharedBy.includes(pid));
  if (sharedBy.length === 0) {
    return { expense: null, error: "Tick at least one person who shared this expense." };
  }

  return {
    expense: { id, description, amountCents: amount.cents, paidBy: input.paidBy, sharedBy },
    error: null,
  };
}

// Each of these returns { expenses, error }, like the people functions.
export function addExpense(expenses, input, people, newId) {
  const { expense, error } = buildExpense(input, people, newId);
  if (error) {
    return { expenses, error };
  }
  return { expenses: [...expenses, expense], error: null };
}

export function updateExpense(expenses, id, input, people) {
  const { expense, error } = buildExpense(input, people, id);
  if (error) {
    return { expenses, error };
  }
  return { expenses: expenses.map((e) => (e.id === id ? expense : e)), error: null };
}

export function deleteExpense(expenses, id) {
  return expenses.filter((e) => e.id !== id);
}

export function totalCents(expenses) {
  return expenses.reduce((sum, e) => sum + e.amountCents, 0);
}
