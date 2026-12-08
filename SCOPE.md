# SCOPE.md: Trip Splitter v1 (MVP)

**Purpose:** a group of friends records who paid what on a trip. The app shows each person's balance and the fewest practical transfers to settle up ("Marko pays Ana €42").

**Users:** one person enters everything for the group, on a phone or computer, then shares the result as text.

---

## In scope for v1

### People
- [x] Add a person (name)
- [x] Rename a person
- [x] Remove a person (blocked, with a clear message, while they are part of any expense)

### Expenses
- [x] Add an expense: description (e.g. "Fuel"), amount, who paid, who shared it
- [x] "Shared by": a tick box per person, **everyone ticked by default**
- [x] Split **equally** among the people who shared it
- [x] Edit an expense
- [x] Delete an expense (with "Are you sure?")
- [x] List of all expenses with totals

### Results
- [x] **Balance per person:** total paid minus their fair share. Positive = is owed money, negative = owes money
- [x] **Settle-up transfers:** "X pays Y €Z", at most (number of people − 1) transfers
- [x] **Copy summary** button: plain text of balances and transfers, ready to paste into WhatsApp

### Trip
- [x] One trip at a time, one currency (default €)
- [x] Trip name (optional)
- [x] Data saved automatically in this browser (localStorage). Nothing is sent anywhere
- [x] "New trip" button: clears everything (with "Are you sure?")

### Quality requirements
- [x] Works on phones (from 360 px wide) and on computers; phone-first layout
- [x] Money is calculated in whole **cents**, not decimal euros (avoids rounding errors like 0.1 + 0.2 = 0.30000000000000004)
- [x] Leftover cents from uneven splits are assigned consistently, so the totals always balance to exactly €0.00
- [x] Input checks: amount > 0 with at most 2 decimals; names not empty, not duplicated, max 30 characters
- [x] User-entered text is always shown as text, never run as code (protects against code injection)
- [x] Usable with a keyboard; readable contrast; labelled inputs
- [x] English only

---

## Out of scope for v1 (deliberately)

| Feature | Why it's out | Maybe later? |
|---|---|---|
| User accounts / logins | Needs a backend and handling personal data | Unlikely |
| Syncing a trip between several phones | Needs a server and database | v2+ |
| Sharing a trip by link | Possible without a server, but adds complexity | v2 |
| Unequal splits (amounts, %, shares) | About 10% of cases, but double the logic and UI | v2 |
| Multiple currencies / conversion | Needs live exchange rates from an outside service | v2+ |
| Several saved trips | Simple, but not essential | v2 |
| Other languages (e.g. Slovenian) | Translation work | v2 |
| Receipts / photos | Storage and privacy | No |
| Payments inside the app | Regulated, risky, not the purpose | No |
| Analytics / tracking | Not needed; keeps the legal side minimal | No |

---

## Tech stack

| Part | Choice | Why |
|---|---|---|
| Structure | HTML | The browser reads it directly |
| Look | CSS (phone-first) | No framework needed for an app this size |
| Behaviour | Plain JavaScript (ES modules) | No dependencies, no build step, every line understandable |
| Storage | localStorage (in the browser) | No server or database; data stays on the user's device |
| Tests | Node.js built-in test runner (`node --test`) | Nothing extra to install |
| Local preview | To be chosen at the start of Phase 2 | — |
| Hosting | Static site on a free host, chosen in Phase 5 | Plain files can be hosted anywhere |

**Rejected:** Vite (adds dependencies and a build step, not needed yet), React (steep learning curve, hundreds of dependencies).

---

## Settle-up method (plain words)

1. Work out each person's balance.
2. Repeat: the person who owes the most pays the person who is owed the most, as much as possible. One of them reaches zero.
3. Stop when everyone is at zero.

This never needs more than (people − 1) transfers and is usually the true minimum. Finding the guaranteed absolute minimum in every case is a much harder problem and not worth it for trips.

---

## Test scenario (from a real trip: 5 people, fuel and food)

People: Ana, Bojan, Marko, Nina, Tina (sample names)

| Expense | Amount | Paid by | Shared by |
|---|---|---|---|
| Fuel (outbound) | €120.00 | Marko | everyone |
| Groceries | €64.50 | Ana | everyone |
| Dinner | €90.00 | Bojan | Ana, Bojan, Marko (3 people) |
| Fuel (return) | €100.00 | Marko | everyone |
| Lunch | €37.40 | Nina | Nina, Tina |

Expected results will be worked out by hand and written as tests in Phase 2/3.

---

## Done check for v1

All "In scope" boxes ticked, tests pass, it works on a phone-sized screen and on desktop, and it's live at a public link.
