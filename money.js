// money.js: converting between what people type ("64.50", "64,50")
// and whole cents (6450). All maths in the app uses whole cents,
// so there are never decimal rounding errors.

export const MAX_CENTS = 100_000_000; // €1,000,000.00, a sanity limit

// Turn typed text into cents. Returns { cents, error }.
// Accepts a dot or a comma as the decimal mark, and an optional € sign.
export function parseAmount(raw) {
  const text = String(raw ?? "")
    .trim()
    .replace(/^€\s*/, "")
    .replace(/\s*€$/, "");

  if (text === "") {
    return { cents: null, error: "Please enter an amount." };
  }
  // Digits, optionally followed by . or , and 1–2 more digits. Nothing else.
  if (!/^\d+([.,]\d{1,2})?$/.test(text)) {
    return { cents: null, error: "Enter an amount like 64.50 (numbers only, at most 2 decimals)." };
  }

  const [whole, fraction = ""] = text.split(/[.,]/);
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));

  if (cents <= 0) {
    return { cents: null, error: "Amount must be more than 0." };
  }
  if (cents > MAX_CENTS) {
    return { cents: null, error: "Amount is too large (maximum €1,000,000)." };
  }
  return { cents, error: null };
}

// 6450 -> "€64.50", -4200 -> "-€42.00"
export function formatCents(cents) {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const euros = Math.floor(abs / 100);
  const rest = String(abs % 100).padStart(2, "0");
  return `${sign}€${euros}.${rest}`;
}

// For balances: 310 -> "+€3.10", -2240 -> "-€22.40", 0 -> "€0.00"
export function formatSignedCents(cents) {
  return cents > 0 ? `+${formatCents(cents)}` : formatCents(cents);
}

// 6450 -> "64.50" (for putting an amount back into the form when editing)
export function centsToInput(cents) {
  return formatCents(cents).replace("€", "");
}
