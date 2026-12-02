import type { IconName } from "@/components/ui/Icon";
import type { CalculatorSlug, LoanSlug } from "@/config/site";

/** Icon per loan product, shared by the loan cards, the mega-menu and the mobile panel. */
export const loanIcons: Record<LoanSlug, IconName> = {
  ipotechni: "home",
  refinansirane: "refresh",
  biznes: "briefcase",
  potrebitelski: "wallet",
};

/** Icon per calculator, shared by the calculator cards, the dropdown and the mobile panel. */
export const calculatorIcons: Record<CalculatorSlug, IconName> = {
  "mesechna-vnoska": "calendar",
  refinansirane: "trendDown",
  "kolko-moga-da-iztegla": "banknote",
  "spored-vnoskata": "coins",
  "tekushta-lihva": "percent",
  "cena-na-kredita": "receipt",
  "taksi-pri-pokupka": "landmark",
  "notarialni-taksi-ipoteka": "stamp",
  "cena-na-imota": "key",
};
