// people.js: the rules for the list of people.
// No page code in here, only data in and data out, so these functions
// can be tested on their own later (Phase 3).
//
// Each function returns { people, error }:
//   error = null   -> success, use the new people list
//   error = "..."  -> rejected, people list unchanged, show the message

export const MAX_NAME_LENGTH = 30;

// Tidy up typed text: remove spaces at the ends, collapse double spaces.
export function cleanName(raw) {
  return String(raw ?? "").trim().replace(/\s+/g, " ");
}

// Check a name. Returns an error message, or null if it's OK.
// ignoreId: when renaming, the person's own current name doesn't count as a duplicate.
export function validateName(raw, people, ignoreId = null) {
  const name = cleanName(raw);
  if (name === "") {
    return "Please enter a name.";
  }
  if (name.length > MAX_NAME_LENGTH) {
    return `Names can be at most ${MAX_NAME_LENGTH} characters.`;
  }
  const taken = people.some(
    (p) => p.id !== ignoreId && p.name.toLowerCase() === name.toLowerCase()
  );
  if (taken) {
    return `"${name}" is already on the list.`;
  }
  return null;
}

export function addPerson(people, raw, newId) {
  const error = validateName(raw, people);
  if (error) {
    return { people, error };
  }
  return { people: [...people, { id: newId, name: cleanName(raw) }], error: null };
}

export function renamePerson(people, id, raw) {
  const error = validateName(raw, people, id);
  if (error) {
    return { people, error };
  }
  const name = cleanName(raw);
  return {
    people: people.map((p) => (p.id === id ? { ...p, name } : p)),
    error: null,
  };
}

// True if the person paid for, or shared, any expense.
export function isPersonInExpenses(id, expenses) {
  return expenses.some((e) => e.paidBy === id || e.sharedBy.includes(id));
}

// Removing is blocked while the person is part of an expense,
// so old expenses are never silently changed.
export function removePerson(people, id, expenses) {
  const person = people.find((p) => p.id === id);
  if (!person) {
    return { people, error: null };
  }
  if (isPersonInExpenses(id, expenses)) {
    return {
      people,
      error: `${person.name} is part of an expense. Change or delete those expenses first.`,
    };
  }
  return { people: people.filter((p) => p.id !== id), error: null };
}
