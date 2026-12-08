// summary.js: builds the plain-text summary for the "Copy summary" button,
// ready to paste into WhatsApp or an email. No page code here.

import { formatCents } from "./money.js";
import { totalCents } from "./expenses.js";

export function buildSummary({ tripName = "", people, expenses, balances, transfers }) {
  const nameOf = (id) => people.find((p) => p.id === id)?.name ?? "?";
  const count = expenses.length;
  const title = tripName.trim();

  const lines = [
    title ? `Trip Splitter summary: ${title}` : "Trip Splitter summary",
    `Total spent: ${formatCents(totalCents(expenses))} (${count} ${count === 1 ? "expense" : "expenses"})`,
    "",
    "Balances:",
  ];

  for (const b of balances) {
    if (b.balanceCents > 0) {
      lines.push(`${b.name}: gets back ${formatCents(b.balanceCents)}`);
    } else if (b.balanceCents < 0) {
      lines.push(`${b.name}: owes ${formatCents(-b.balanceCents)}`);
    } else {
      lines.push(`${b.name}: settled`);
    }
  }

  lines.push("");
  if (transfers.length === 0) {
    lines.push("Everyone is settled up. No transfers needed.");
  } else {
    lines.push("To settle up:");
    transfers.forEach((t, i) => {
      lines.push(`${i + 1}. ${nameOf(t.from)} pays ${nameOf(t.to)} ${formatCents(t.amountCents)}`);
    });
  }

  return lines.join("\n");
}
