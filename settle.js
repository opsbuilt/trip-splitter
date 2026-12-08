// settle.js: the settle-up maths. All amounts are whole cents.
// No page code here, so every function can be tested on its own
// (see tests/settle.test.js).

// Split an amount as evenly as possible between `count` people.
// Leftover cents go one each to the first people in the list, so the
// parts always add up to exactly the original amount.
//   splitEvenly(1000, 3) -> [334, 333, 333]
export function splitEvenly(amountCents, count) {
  const base = Math.floor(amountCents / count);
  const leftover = amountCents - base * count;
  return Array.from({ length: count }, (_, i) => base + (i < leftover ? 1 : 0));
}

// For each person: how much they paid, their fair share, and the difference.
//   balance > 0 -> the group owes them money
//   balance < 0 -> they owe the group money
// Returns [{ personId, name, paidCents, shareCents, balanceCents }] in people order.
export function calculateBalances(people, expenses) {
  const rows = new Map(
    people.map((p) => [
      p.id,
      { personId: p.id, name: p.name, paidCents: 0, shareCents: 0, balanceCents: 0 },
    ])
  );

  for (const expense of expenses) {
    const payer = rows.get(expense.paidBy);
    if (payer) payer.paidCents += expense.amountCents;

    if (expense.sharedBy.length === 0) continue; // can't happen via the form; guard anyway
    const shares = splitEvenly(expense.amountCents, expense.sharedBy.length);
    expense.sharedBy.forEach((personId, i) => {
      const row = rows.get(personId);
      if (row) row.shareCents += shares[i];
    });
  }

  for (const row of rows.values()) {
    row.balanceCents = row.paidCents - row.shareCents;
  }
  return [...rows.values()];
}

// Work out who pays whom.
// Method: the person who owes the most pays the person who is owed the most,
// as much as possible; repeat until everyone is at zero.
// Never more than (people − 1) transfers; usually the true minimum.
// Returns [{ from: personId, to: personId, amountCents }].
export function settleUp(balances) {
  const debtors = balances
    .filter((b) => b.balanceCents < 0)
    .map((b) => ({ id: b.personId, left: -b.balanceCents }));
  const creditors = balances
    .filter((b) => b.balanceCents > 0)
    .map((b) => ({ id: b.personId, left: b.balanceCents }));

  const transfers = [];
  while (debtors.length > 0 && creditors.length > 0) {
    // Biggest first. Ties keep the people-list order, so results are predictable.
    debtors.sort((a, b) => b.left - a.left);
    creditors.sort((a, b) => b.left - a.left);

    const debtor = debtors[0];
    const creditor = creditors[0];
    const amountCents = Math.min(debtor.left, creditor.left);

    transfers.push({ from: debtor.id, to: creditor.id, amountCents });
    debtor.left -= amountCents;
    creditor.left -= amountCents;

    if (debtor.left === 0) debtors.shift();
    if (creditor.left === 0) creditors.shift();
  }
  return transfers;
}
