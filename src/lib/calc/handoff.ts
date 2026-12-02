/**
 * Calculator → consultation form hand-off (1a, FR-1). When a visitor clicks the calculator's
 * call to action, what they calculated travels to the form in sessionStorage (this tab only,
 * never the URL, never analytics), so they don't type it again and Desislava sees the context.
 */
import { productValues, type LeadProduct } from "@/lib/lead/schema";
import type { CalculatorField, LiveCalculatorSlug } from "@/content/calculators";
import { formatInput } from "./input";

export const HANDOFF_KEY = "ec-calc";
/** Fired on window after a hand-off is stored, so a form already on the page picks it up. */
export const HANDOFF_EVENT = "ec-calc-handoff";

export type Handoff = {
  /** Pre-selects the form's product when the calculator implies one. */
  product?: LeadProduct;
  /** Whole euros as digits, for the form's amount field. */
  amount?: string;
  /** One line for the form's notes, e.g. "Месечна вноска 499,48 € (120 000 € · 30 г. · 2,9 %)". */
  summary: string;
};

type Rule = { product?: LeadProduct; amount?: (v: Record<string, number>) => number };

/** Which product each calculator implies, and which value is the loan amount. */
const RULES: Record<LiveCalculatorSlug, Rule> = {
  "mesechna-vnoska": { amount: (v) => v.amount },
  refinansirane: { product: "refinansirane", amount: (v) => v.balance },
  "kolko-moga-da-iztegla": {},
  "spored-vnoskata": {},
  "tekushta-lihva": { product: "refinansirane", amount: (v) => v.balance },
  "cena-na-kredita": { amount: (v) => v.amount },
  "taksi-pri-pokupka": { product: "ipotechni" },
  "notarialni-taksi-ipoteka": { product: "ipotechni", amount: (v) => v.loanAmount },
  "cena-na-imota": { product: "ipotechni", amount: (v) => v.price - v.downPayment },
};

export function buildHandoff(
  slug: LiveCalculatorSlug,
  fields: readonly CalculatorField[],
  values: Record<string, number>,
  result: { label: string; value: string },
): Handoff {
  const rule = RULES[slug];
  // Zero-valued inputs (fees left at 0, no tax assessment) add noise, so they are left out.
  const inputs = fields
    .filter((field) => values[field.key] > 0)
    .map((field) => `${formatInput(values[field.key])} ${field.unit}`);
  const summary = `${result.label} ${result.value}${inputs.length ? ` (${inputs.join(" · ")})` : ""}`;
  const amount = rule.amount?.(values);
  return {
    product: rule.product,
    amount: amount && amount > 0 ? String(Math.round(amount)) : undefined,
    summary,
  };
}

/** Reads a stored hand-off; anything malformed counts as none. */
export function parseHandoff(raw: string | null): Handoff | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<Handoff>;
    if (typeof data.summary !== "string" || data.summary.length > 300) return null;
    return {
      summary: data.summary,
      product: (productValues as readonly unknown[]).includes(data.product)
        ? data.product
        : undefined,
      amount:
        typeof data.amount === "string" && /^\d{1,8}$/.test(data.amount) ? data.amount : undefined,
    };
  } catch {
    return null;
  }
}
