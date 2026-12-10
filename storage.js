// storage.js: saving the trip in the browser's localStorage and loading it back.
//
// localStorage only stores text, so the trip is converted to JSON text to save
// and back to data to load. Saved data is checked carefully on load: it could be
// damaged, edited by hand, or from an older version of the app, and the app must
// never crash or calculate with bad data because of it.
//
// `storage` is passed in (normally window.localStorage), so tests can use a fake one.

import { MAX_NAME_LENGTH } from "./people.js";
import { MAX_DESCRIPTION_LENGTH } from "./expenses.js";
import { MAX_CENTS } from "./money.js";

export const STORAGE_KEY = "trip-splitter";
export const BACKUP_KEY = "trip-splitter-backup"; // unreadable data is copied here, never just deleted
export const DATA_VERSION = 1;
export const MAX_TRIP_NAME_LENGTH = 60;

export function emptyTrip() {
  return { tripName: "", people: [], expenses: [] };
}

// Trip -> JSON text
export function serialize(trip) {
  return JSON.stringify({
    version: DATA_VERSION,
    tripName: trip.tripName,
    people: trip.people,
    expenses: trip.expenses,
  });
}

// JSON text -> trip, or null if the text isn't a valid saved trip.
export function deserialize(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isValidTrip(data)) {
    return null;
  }
  // Copy only the fields we know about; ignore anything extra.
  return {
    tripName: data.tripName,
    people: data.people.map(({ id, name }) => ({ id, name })),
    expenses: data.expenses.map(({ id, description, amountCents, paidBy, sharedBy }) => ({
      id,
      description,
      amountCents,
      paidBy,
      sharedBy: [...sharedBy],
    })),
  };
}

function isText(value, maxLength, allowEmpty = false) {
  return (
    typeof value === "string" &&
    value.length <= maxLength &&
    (allowEmpty || value.trim() !== "")
  );
}

// The same rules the forms enforce, checked again on loaded data.
export function isValidTrip(data) {
  if (!data || typeof data !== "object" || data.version !== DATA_VERSION) return false;
  if (!isText(data.tripName, MAX_TRIP_NAME_LENGTH, true)) return false;
  if (!Array.isArray(data.people) || !Array.isArray(data.expenses)) return false;

  const personIds = new Set();
  for (const p of data.people) {
    if (!p || !isText(p.id, 100) || !isText(p.name, MAX_NAME_LENGTH)) return false;
    if (personIds.has(p.id)) return false;
    personIds.add(p.id);
  }

  const expenseIds = new Set();
  for (const e of data.expenses) {
    if (!e || !isText(e.id, 100) || expenseIds.has(e.id)) return false;
    expenseIds.add(e.id);
    if (!isText(e.description, MAX_DESCRIPTION_LENGTH)) return false;
    if (!Number.isInteger(e.amountCents) || e.amountCents < 1 || e.amountCents > MAX_CENTS) return false;
    if (!personIds.has(e.paidBy)) return false;
    if (!Array.isArray(e.sharedBy) || e.sharedBy.length === 0) return false;
    if (!e.sharedBy.every((id) => personIds.has(id))) return false;
    if (new Set(e.sharedBy).size !== e.sharedBy.length) return false; // no one twice
  }
  return true;
}

// Returns { trip, problem }:
//   problem = null          -> fine (saved trip, or nothing saved yet)
//   problem = "unreadable"  -> something was saved but it's damaged (or from a newer
//                              app version); a copy was kept under BACKUP_KEY
//                              (backedUp = true if that worked), then starting fresh
//   problem = "unavailable" -> the browser won't let us use storage (e.g. blocked)
export function loadTrip(storage) {
  let text;
  try {
    text = storage.getItem(STORAGE_KEY);
  } catch {
    return { trip: emptyTrip(), problem: "unavailable" };
  }
  if (text === null) {
    return { trip: emptyTrip(), problem: null };
  }
  const trip = deserialize(text);
  if (trip) {
    return { trip, problem: null };
  }
  // Keep a copy before the app's next save overwrites it, so it can be recovered.
  let backedUp = false;
  try {
    storage.setItem(BACKUP_KEY, text);
    backedUp = true;
  } catch {
    // Storage full or blocked: nothing more we can do.
  }
  return { trip: emptyTrip(), problem: "unreadable", backedUp };
}

// Returns true if saved, false if the browser refused (full, blocked, private mode...).
export function saveTrip(storage, trip) {
  try {
    storage.setItem(STORAGE_KEY, serialize(trip));
    return true;
  } catch {
    return false;
  }
}

export function clearTrip(storage) {
  try {
    storage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
