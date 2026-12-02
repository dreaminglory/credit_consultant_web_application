import { describe, expect, it } from "vitest";
import { calculatorCopy } from "@/content/calculators";
import { buildHandoff, parseHandoff } from "./handoff";

const norm = (s: string) => s.replace(/\s/g, " ");

describe("buildHandoff", () => {
  it("payment calculator: amount and a summary with the inputs, no product guessed", () => {
    const h = buildHandoff(
      "mesechna-vnoska",
      calculatorCopy["mesechna-vnoska"].fields,
      { amount: 120000, years: 30, ratePct: 2.9 },
      { label: "Месечна вноска", value: "499,48 €" },
    );
    expect(h.product).toBeUndefined();
    expect(h.amount).toBe("120000");
    expect(norm(h.summary)).toBe("Месечна вноска 499,48 € (120 000 € · 30 г. · 2,9 %)");
  });

  it("refinancing: product refinansirane and the balance as amount", () => {
    const h = buildHandoff(
      "refinansirane",
      calculatorCopy.refinansirane.fields,
      { balance: 90000, years: 22, currentRatePct: 4.2, newRatePct: 2.9, switchingCosts: 600 },
      { label: "Спестявате на месец", value: "60 €" },
    );
    expect(h.product).toBe("refinansirane");
    expect(h.amount).toBe("90000");
  });

  it("property cost: loan amount is price minus down payment; zero inputs are left out", () => {
    const h = buildHandoff(
      "cena-na-imota",
      calculatorCopy["cena-na-imota"].fields,
      { price: 150000, downPayment: 30000, transferTaxPct: 2.5, taxAssessment: 0 },
      { label: "Трябват ви в началото", value: "35 000 €" },
    );
    expect(h.product).toBe("ipotechni");
    expect(h.amount).toBe("120000");
    expect(h.summary).not.toMatch(/\b0 €/);
  });

  it("income calculator: no amount (the result is a maximum, not a request)", () => {
    const h = buildHandoff(
      "kolko-moga-da-iztegla",
      calculatorCopy["kolko-moga-da-iztegla"].fields,
      { netIncome: 2600, otherPayments: 200, years: 30, ratePct: 2.9 },
      { label: "Можете да изтеглите до", value: "150 000 €" },
    );
    expect(h.amount).toBeUndefined();
  });
});

describe("parseHandoff", () => {
  it("round-trips a valid hand-off", () => {
    const h = { product: "ipotechni", amount: "120000", summary: "x" };
    expect(parseHandoff(JSON.stringify(h))).toEqual(h);
  });

  it.each([null, "", "not json", "{}", JSON.stringify({ summary: 5 })])("rejects %s", (raw) => {
    expect(parseHandoff(raw)).toBeNull();
  });

  it("drops an unknown product and a malformed amount", () => {
    expect(
      parseHandoff(JSON.stringify({ summary: "x", product: "hack", amount: "12abc" })),
    ).toEqual({ summary: "x", product: undefined, amount: undefined });
  });
});
