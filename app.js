// app.js: connects the page to the rules in people.js.
// It reads what the user types, updates the data, and redraws the list.

import { addPerson, renamePerson, removePerson, MAX_NAME_LENGTH } from "./people.js";

// All app data lives here. (Saving it in the browser comes in a later step,
// so for now a page reload starts empty.)
const state = {
  people: [], // [{ id, name }]
  expenses: [], // filled in by the Expenses step
};

let editingId = null; // id of the person being renamed, or null

// Grab the page elements we work with (by their id in index.html).
const addForm = document.getElementById("person-form");
const nameInput = document.getElementById("person-name");
const errorBox = document.getElementById("person-error");
const list = document.getElementById("people-list");
const emptyMessage = document.getElementById("people-empty");

function showError(message) {
  errorBox.textContent = message ?? "";
}

// "Add" button (or Enter in the name field)
addForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the browser's default: reloading the page
  const result = addPerson(state.people, nameInput.value, crypto.randomUUID());
  showError(result.error);
  if (result.error) {
    return;
  }
  state.people = result.people;
  nameInput.value = "";
  nameInput.focus();
  render();
});

// Redraw the whole list from the data. Simple and hard to get wrong.
function render() {
  list.replaceChildren();
  emptyMessage.hidden = state.people.length > 0;
  for (const person of state.people) {
    list.append(person.id === editingId ? editRow(person) : viewRow(person));
  }
}

// A normal row: name + Rename + Remove
function viewRow(person) {
  const li = document.createElement("li");

  const name = document.createElement("span");
  name.className = "person-name";
  // textContent shows the name as plain text, never as code.
  // This is the protection against code injection.
  name.textContent = person.name;

  const renameButton = makeButton("Rename", "secondary", () => {
    editingId = person.id;
    showError(null);
    render();
    list.querySelector("input")?.focus();
  });
  renameButton.setAttribute("aria-label", `Rename ${person.name}`);

  const removeButton = makeButton("Remove", "danger", () => {
    const result = removePerson(state.people, person.id, state.expenses);
    if (result.error) {
      showError(result.error);
      return;
    }
    if (!confirm(`Remove ${person.name}?`)) {
      return;
    }
    state.people = result.people;
    showError(null);
    render();
  });
  removeButton.setAttribute("aria-label", `Remove ${person.name}`);

  li.append(name, renameButton, removeButton);
  return li;
}

// A row being renamed: text field + Save + Cancel
function editRow(person) {
  const li = document.createElement("li");
  const editForm = document.createElement("form");
  editForm.className = "row";

  const field = document.createElement("input");
  field.type = "text";
  field.value = person.name;
  field.maxLength = MAX_NAME_LENGTH;
  field.autocomplete = "off";
  field.setAttribute("aria-label", `New name for ${person.name}`);
  field.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      stopEditing();
    }
  });

  const saveButton = document.createElement("button");
  saveButton.type = "submit";
  saveButton.textContent = "Save";

  const cancelButton = makeButton("Cancel", "secondary", stopEditing);

  editForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = renamePerson(state.people, person.id, field.value);
    showError(result.error);
    if (result.error) {
      return;
    }
    state.people = result.people;
    stopEditing();
  });

  editForm.append(field, saveButton, cancelButton);
  li.append(editForm);
  return li;
}

function stopEditing() {
  editingId = null;
  showError(null);
  render();
}

function makeButton(label, kind, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = kind;
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

render();
