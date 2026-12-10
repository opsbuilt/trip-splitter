// app.js: connects the page to the rules in people.js, expenses.js, money.js,
// settle.js, summary.js and storage.js.
// It reads what the user types, updates the data, saves it, and redraws the page.

import { addPerson, renamePerson, removePerson, MAX_NAME_LENGTH } from "./people.js";
import { addExpense, updateExpense, deleteExpense, totalCents } from "./expenses.js";
import { formatCents, formatSignedCents, centsToInput } from "./money.js";
import { calculateBalances, settleUp } from "./settle.js";
import { buildSummary } from "./summary.js";
import {
  loadTrip,
  saveTrip,
  clearTrip,
  emptyTrip,
  STORAGE_KEY,
  MAX_TRIP_NAME_LENGTH,
} from "./storage.js";

// The browser's storage. Some browsers block it (e.g. strict privacy settings);
// then we use a stand-in that can't save, and tell the user.
function getStorage() {
  try {
    return window.localStorage;
  } catch {
    return {
      getItem: () => null,
      setItem: () => {
        throw new Error("Storage unavailable");
      },
      removeItem: () => {},
    };
  }
}
const storage = getStorage();

// All app data lives here, starting from whatever was saved last time.
//   tripName: ""
//   people:   [{ id, name }]
//   expenses: [{ id, description, amountCents, paidBy, sharedBy }]
const loaded = loadTrip(storage);
const state = loaded.trip;

let editingPersonId = null; // person being renamed, or null
let editingExpenseId = null; // expense being edited, or null

const $ = (id) => document.getElementById(id);

// ---------- Small helpers ----------

// Create a page element. Text always goes in via textContent:
// it's shown as plain text, never run as code (code-injection protection).
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function makeButton(label, kind, onClick) {
  const button = el("button", kind, label);
  button.type = "button";
  button.addEventListener("click", onClick);
  return button;
}

function nameOf(personId) {
  return state.people.find((p) => p.id === personId)?.name ?? "?";
}

// Save, then redraw everything from the data. Every change goes through here,
// so nothing can be changed without being saved.
function render() {
  save();
  draw();
}

// Redraw only (no save). Used when another tab changed the data.
function draw() {
  renderPeople();
  renderExpenseForm();
  renderExpenses();
  renderResults();
}

// ======================================================================
// PEOPLE
// ======================================================================

const personForm = $("person-form");
const personInput = $("person-name");
const personError = $("person-error");
const peopleList = $("people-list");
const peopleEmpty = $("people-empty");

function showPersonError(message) {
  personError.textContent = message ?? "";
}

personForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the browser's default: reloading the page
  const result = addPerson(state.people, personInput.value, crypto.randomUUID());
  showPersonError(result.error);
  if (result.error) return;
  state.people = result.people;
  personInput.value = "";
  personInput.focus();
  render();
});

function renderPeople() {
  peopleList.replaceChildren();
  peopleEmpty.hidden = state.people.length > 0;
  for (const person of state.people) {
    peopleList.append(person.id === editingPersonId ? personEditRow(person) : personViewRow(person));
  }
}

function personViewRow(person) {
  const li = el("li");
  const name = el("span", "person-name", person.name);

  const renameButton = makeButton("Rename", "secondary", () => {
    editingPersonId = person.id;
    showPersonError(null);
    render();
    peopleList.querySelector("input")?.focus();
  });
  renameButton.setAttribute("aria-label", `Rename ${person.name}`);

  const removeButton = makeButton("Remove", "danger", () => {
    const result = removePerson(state.people, person.id, state.expenses);
    if (result.error) {
      showPersonError(result.error);
      return;
    }
    if (!confirm(`Remove ${person.name}?`)) return;
    state.people = result.people;
    showPersonError(null);
    render();
  });
  removeButton.setAttribute("aria-label", `Remove ${person.name}`);

  li.append(name, renameButton, removeButton);
  return li;
}

function personEditRow(person) {
  const li = el("li");
  const editForm = el("form", "row");

  const field = el("input");
  field.type = "text";
  field.value = person.name;
  field.maxLength = MAX_NAME_LENGTH;
  field.autocomplete = "off";
  field.setAttribute("aria-label", `New name for ${person.name}`);
  field.addEventListener("keydown", (event) => {
    if (event.key === "Escape") stopEditingPerson();
  });

  const saveButton = el("button", "", "Save");
  saveButton.type = "submit";
  const cancelButton = makeButton("Cancel", "secondary", stopEditingPerson);

  editForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = renamePerson(state.people, person.id, field.value);
    showPersonError(result.error);
    if (result.error) return;
    state.people = result.people;
    stopEditingPerson();
  });

  editForm.append(field, saveButton, cancelButton);
  li.append(editForm);
  return li;
}

function stopEditingPerson() {
  editingPersonId = null;
  showPersonError(null);
  render();
}

// ======================================================================
// EXPENSES
// ======================================================================

const expenseForm = $("expense-form");
const descInput = $("expense-desc");
const amountInput = $("expense-amount");
const paidBySelect = $("expense-paid-by");
const sharedByBox = $("expense-shared-by");
const expenseSubmit = $("expense-submit");
const expenseCancel = $("expense-cancel");
const expenseError = $("expense-error");
const expensesNeedPeople = $("expenses-need-people");
const expensesEmpty = $("expenses-empty");
const expensesList = $("expenses-list");
const expensesTotal = $("expenses-total");

function showExpenseError(message) {
  expenseError.textContent = message ?? "";
}

// Rebuild the "Paid by" dropdown and "Shared by" tick boxes from the people list,
// keeping whatever the user had already chosen.
function renderExpenseForm() {
  const hasPeople = state.people.length > 0;
  expenseForm.hidden = !hasPeople;
  expensesNeedPeople.hidden = hasPeople;

  const chosen = paidBySelect.value;
  paidBySelect.replaceChildren(
    ...state.people.map((p) => {
      const option = el("option", "", p.name);
      option.value = p.id;
      return option;
    })
  );
  if (state.people.some((p) => p.id === chosen)) paidBySelect.value = chosen;

  // Remember earlier ticks; people not seen before start ticked.
  const previous = new Map(
    [...sharedByBox.querySelectorAll("input")].map((box) => [box.value, box.checked])
  );
  sharedByBox.replaceChildren(
    ...state.people.map((p) => {
      const label = el("label", "check");
      const box = el("input");
      box.type = "checkbox";
      box.value = p.id;
      box.checked = previous.get(p.id) ?? true;
      label.append(box, p.name); // a plain string here is added as text, not code
      return label;
    })
  );
}

function readExpenseForm() {
  return {
    description: descInput.value,
    amount: amountInput.value,
    paidBy: paidBySelect.value,
    sharedBy: [...sharedByBox.querySelectorAll("input:checked")].map((box) => box.value),
  };
}

function setAllTicks(ids) {
  for (const box of sharedByBox.querySelectorAll("input")) {
    box.checked = ids === "all" || ids.includes(box.value);
  }
}

expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = readExpenseForm();
  const result = editingExpenseId
    ? updateExpense(state.expenses, editingExpenseId, input, state.people)
    : addExpense(state.expenses, input, state.people, crypto.randomUUID());
  showExpenseError(result.error);
  if (result.error) return;
  state.expenses = result.expenses;
  resetExpenseForm();
  render();
  descInput.focus();
});

expenseCancel.addEventListener("click", () => {
  resetExpenseForm();
  render();
});

expenseForm.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && editingExpenseId) {
    resetExpenseForm();
    render();
  }
});

// Back to "add a new expense" mode. "Paid by" is kept: handy when one
// person paid for several things in a row.
function resetExpenseForm() {
  editingExpenseId = null;
  descInput.value = "";
  amountInput.value = "";
  setAllTicks("all");
  expenseSubmit.textContent = "Add expense";
  expenseCancel.hidden = true;
  showExpenseError(null);
}

function startEditingExpense(expense) {
  editingExpenseId = expense.id;
  descInput.value = expense.description;
  amountInput.value = centsToInput(expense.amountCents);
  paidBySelect.value = expense.paidBy;
  setAllTicks(expense.sharedBy);
  expenseSubmit.textContent = "Save changes";
  expenseCancel.hidden = false;
  showExpenseError(null);
  render();
  expenseForm.scrollIntoView({ behavior: "smooth", block: "start" });
  descInput.focus({ preventScroll: true });
}

function renderExpenses() {
  expensesList.replaceChildren();
  expensesEmpty.hidden = state.expenses.length > 0 || state.people.length === 0;
  for (const expense of state.expenses) {
    expensesList.append(expenseRow(expense));
  }
  expensesTotal.textContent =
    state.expenses.length > 0 ? `Trip total: ${formatCents(totalCents(state.expenses))}` : "";
}

function sharedText(expense) {
  if (expense.sharedBy.length === state.people.length) {
    return `shared by everyone (${expense.sharedBy.length})`;
  }
  return `shared by ${expense.sharedBy.map(nameOf).join(", ")}`;
}

function expenseRow(expense) {
  const li = el("li", expense.id === editingExpenseId ? "editing" : "");

  const details = el("div", "expense-details");
  const top = el("div", "expense-top");
  top.append(
    el("span", "expense-desc", expense.description),
    el("span", "expense-amount", formatCents(expense.amountCents))
  );
  const meta = el("div", "expense-meta", `Paid by ${nameOf(expense.paidBy)} · ${sharedText(expense)}`);
  details.append(top, meta);

  const actions = el("div", "expense-actions");
  const editButton = makeButton("Edit", "secondary", () => startEditingExpense(expense));
  editButton.setAttribute("aria-label", `Edit ${expense.description}`);
  const deleteButton = makeButton("Delete", "danger", () => {
    const question = `Delete "${expense.description}" (${formatCents(expense.amountCents)})?`;
    if (!confirm(question)) return;
    state.expenses = deleteExpense(state.expenses, expense.id);
    if (editingExpenseId === expense.id) resetExpenseForm();
    render();
  });
  deleteButton.setAttribute("aria-label", `Delete ${expense.description}`);
  actions.append(editButton, deleteButton);

  li.append(details, actions);
  return li;
}

// ======================================================================
// RESULTS (balances, transfers, copy summary)
// ======================================================================

const resultsEmpty = $("results-empty");
const resultsBox = $("results");
const transfersList = $("transfers-list");
const settledMessage = $("settled-message");
const balancesBody = $("balances-body");
const copyButton = $("copy-summary");
const copyStatus = $("copy-status");
const copyFallback = $("copy-fallback");

// The latest results, so the Copy button uses exactly what's on screen.
let latest = { balances: [], transfers: [] };

function renderResults() {
  const hasResults = state.people.length > 0 && state.expenses.length > 0;
  resultsEmpty.hidden = hasResults;
  resultsBox.hidden = !hasResults;
  copyFallback.hidden = true;
  copyStatus.textContent = "";
  if (!hasResults) return;

  const balances = calculateBalances(state.people, state.expenses);
  const transfers = settleUp(balances);
  latest = { balances, transfers };

  // Transfers: "Tina pays Marko €75.60"
  transfersList.replaceChildren(
    ...transfers.map((t) => {
      const li = el("li");
      li.append(
        el("strong", "", nameOf(t.from)),
        " pays ",
        el("strong", "", nameOf(t.to)),
        " ",
        el("span", "transfer-amount", formatCents(t.amountCents))
      );
      return li;
    })
  );
  settledMessage.hidden = transfers.length > 0;

  // Balance table, one row per person
  balancesBody.replaceChildren(
    ...balances.map((b) => {
      const tr = el("tr");
      const tone = b.balanceCents > 0 ? "positive" : b.balanceCents < 0 ? "negative" : "";
      tr.append(
        el("th", "", b.name),
        el("td", "num", formatCents(b.paidCents)),
        el("td", "num", formatCents(b.shareCents)),
        el("td", `num ${tone}`, formatSignedCents(b.balanceCents))
      );
      tr.firstChild.scope = "row";
      return tr;
    })
  );
}

copyButton.addEventListener("click", async () => {
  const text = buildSummary({
    tripName: state.tripName,
    people: state.people,
    expenses: state.expenses,
    balances: latest.balances,
    transfers: latest.transfers,
  });
  try {
    await navigator.clipboard.writeText(text);
    copyFallback.hidden = true;
    copyStatus.textContent = "Copied. Paste it into WhatsApp, email or anywhere.";
  } catch {
    // Some browsers block automatic copying. Show the text so it can be copied by hand.
    copyFallback.value = text;
    copyFallback.hidden = false;
    copyFallback.select();
    copyStatus.textContent = "Couldn't copy automatically. Select the text below and copy it.";
  }
});

// ======================================================================
// TRIP NAME, SAVING, NEW TRIP
// ======================================================================

const tripNameInput = $("trip-name");
const storageStatus = $("storage-status");
const newTripButton = $("new-trip");

tripNameInput.maxLength = MAX_TRIP_NAME_LENGTH;
tripNameInput.value = state.tripName;
tripNameInput.addEventListener("input", () => {
  state.tripName = tripNameInput.value.slice(0, MAX_TRIP_NAME_LENGTH);
  save();
});

let saveFailed = false;

function save() {
  const ok = saveTrip(storage, state);
  if (!ok && !saveFailed) {
    storageStatus.textContent =
      "Warning: this browser won't let the app save (private mode or blocked storage?). " +
      "Your trip will be lost when you close this page. Use Copy summary to keep a record.";
  }
  saveFailed = !ok;
}

if (loaded.problem === "unreadable") {
  storageStatus.textContent = loaded.backedUp
    ? "The saved trip couldn't be read, so a new trip was started. A copy of the old data was kept in this browser."
    : "The saved trip couldn't be read, so a new trip was started.";
}

// If the app is open in another tab and the trip changes there, show the same
// trip here, so two tabs can't silently overwrite each other's work.
// (The browser sends this "storage" event only to the OTHER tabs.)
window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY && event.key !== null) return; // not our data
  const fresh = loadTrip(storage);
  if (fresh.problem) return; // never replace good data here with something unreadable

  Object.assign(state, fresh.trip);
  if (!state.people.some((p) => p.id === editingPersonId)) editingPersonId = null;
  if (editingExpenseId && !state.expenses.some((e) => e.id === editingExpenseId)) resetExpenseForm();
  if (document.activeElement !== tripNameInput) tripNameInput.value = state.tripName;
  draw();
});

newTripButton.addEventListener("click", () => {
  const question =
    "Start a new trip?\n\n" +
    "This permanently deletes all people and expenses saved in this browser. " +
    "Tip: use Copy summary first if you want to keep a record.";
  if (!confirm(question)) return;

  clearTrip(storage);
  Object.assign(state, emptyTrip());
  editingPersonId = null;
  tripNameInput.value = "";
  personInput.value = "";
  showPersonError(null);
  resetExpenseForm();
  storageStatus.textContent = saveFailed ? storageStatus.textContent : "";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

render();
