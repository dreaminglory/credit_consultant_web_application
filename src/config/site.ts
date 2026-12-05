import type { MaybePending } from "./pending";
import { tariffs } from "./tariffs";

const officeCityTaxPct = tariffs.transferTax.municipalities[0].ratePct;

/**
 * Single source of truth for contacts, registration data, banks, navigation and loans (TR-11).
 * Footer, FAQ and legal pages must read registration wording from here (CR-6).
 * Never hard-code any of these values in components.
 */

export type LoanSlug = "ipotechni" | "refinansirane" | "biznes" | "potrebitelski";

export type Loan = {
  slug: LoanSlug;
  name: string;
  /** One-sentence description for the mega-menu and loan cards (CONTENT.md §1). */
  summary: string;
};

export type CalculatorSlug =
  | "mesechna-vnoska"
  | "refinansirane"
  | "kolko-moga-da-iztegla"
  | "spored-vnoskata"
  | "tekushta-lihva"
  | "cena-na-kredita"
  | "taksi-pri-pokupka"
  | "notarialni-taksi-ipoteka"
  | "cena-na-imota";

export type Calculator = {
  slug: CalculatorSlug;
  name: string;
  /** One-line hint for the dropdown (NAV-4). */
  hint: string;
  /** Shown in menus, hub, sitemap and pages; false keeps a built calculator dev-only. */
  available: boolean;
};

export type FooterLink = {
  label: string;
  href: string;
  /** "consent" renders a button that reopens the cookie settings (LC-2); href is the policy. */
  action?: "consent";
};

export type Bank = {
  id: string;
  name: string;
  /** Path under /public. */
  logo: string;
  /** Intrinsic width and height of the file (its viewBox), so the tile reserves space. */
  size: [number, number];
  /** Logo quality notes for the owner (O-4); empty when the file is final. */
  note?: string;
  /** Stacked (icon above wordmark) logos are drawn taller so they match the wide ones. */
  tall?: boolean;
};

export type NavItem =
  | { kind: "link"; label: string; href: string }
  | { kind: "menu"; label: string; menu: "loans" | "calculators"; href: string };

export const site = {
  /** Canonical origin (D-2: https://extraconsultbg.com in production); localhost otherwise. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  /**
   * Search engines may index the site only when this is "true". Off until launch (M10), so the
   * live site with drafts and open owner items stays out of Google.
   */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",

  person: {
    name: "Десислава Арабаджиева",
    nameLatin: "Desislava Arabadzhieva",
    firstName: "Десислава",
    role: "Кредитен консултант",
    city: "Пловдив",
  },

  brand: {
    /** The site is branded with her name (2026-11-26). */
    name: "Десислава Арабаджиева",
    tagline: "Кредитен консултант · ипотечни, бизнес и потребителски кредити, рефинансиране",
    description:
      "Безплатна консултация за ипотечни, потребителски и бизнес кредити и рефинансиране. Сравнявам офертите на банките и водя целия процес вместо вас — в Пловдив, в цяла България и за българи в чужбина.",
  },

  /**
   * Since 2026-11-26 she has no firm of her own: she works only as a credit consultant at
   * CreditMall and is the data controller for the site as a natural person (no ЕИК).
   */
  legal: {
    intermediary: "CreditMall",
    /**
     * CreditMall's logo for the footer (owner supplied 2026-11-27): wordmark recoloured white
     * for the dark footer, gold symbol kept. Confirm CreditMall is happy with this use (O-4).
     */
    intermediaryLogo: {
      src: "/partners/creditmall-light.svg",
      width: 152,
      height: 30,
      href: "https://www.creditmall.bg/",
    },
    bnbRegisterNo: "BCI000104",
    /**
     * BCI000104 is CreditMall's own BNB entry, so the wording must never say she holds the
     * number herself (FT-2). CreditMall approves the exact wording before launch (O-3).
     */
    disclosure:
      "Десислава Арабаджиева · кредитен консултант към CreditMall — кредитен посредник, вписан в регистъра на БНБ под № BCI000104.",
    /** Follows the disclosure in the FAQ and on the Terms page, so both read the same (CR-6). */
    registryNote: "Вписването може да се провери в публичния регистър на БНБ.",
    /** Her address as provider and data controller (ЗЕТ чл. 4, GDPR чл. 13). */
    address: "Пловдив, бул. „Христо Ботев“ 92, Център, 4000" as MaybePending,
    /** How long request data is kept when no contract follows (LC-1); confirmed by the owner. */
    retention: "12 месеца" as MaybePending,
    /** Public authorities named on the legal pages (LC-1, LC-3). Checked 2026-10-19. */
    authorities: {
      bnb: {
        name: "Българска народна банка",
        address: "пл. „Княз Александър I“ 1, 1000 София",
        web: "https://www.bnb.bg",
      },
      kzp: {
        name: "Комисия за защита на потребителите",
        address: "ул. „Врабча“ 1, 1000 София",
        web: "https://kzp.bg",
      },
      kzld: {
        name: "Комисия за защита на личните данни",
        address: "бул. „Проф. Цветан Лазаров“ 2, 1592 София",
        web: "https://www.cpdp.bg",
      },
    },
  },

  /**
   * Consent-gated ad tracking (FR-28) and cookieless analytics (FR-29). Public IDs per
   * environment; nothing loads while a value is empty. The owner supplies them at launch (M10).
   */
  tracking: {
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || undefined,
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || undefined,
    googleAdsConversionLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || undefined,
    googleAdsContactLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL || undefined,
    cfBeaconToken: process.env.NEXT_PUBLIC_CF_BEACON_TOKEN || undefined,
  },

  contact: {
    phone: "0898 354 495" as MaybePending,
    /** E.164 without spaces, used for tel:, Viber and WhatsApp links. */
    phoneE164: "+359898354495" as MaybePending,
    email: "desi.arabadzhieva@creditmall.bg" as MaybePending,
    viber: true,
    whatsapp: true,
  },

  office: {
    city: "Пловдив",
    address: "бул. „Христо Ботев“ 92, Център, 4000" as MaybePending,
    /** Confirmed by the owner 2026-10-17 (O-10). */
    hours: "Пон – Пет, 09:00 – 19:00 ч." as MaybePending,
    /** The same hours for structured data (TR-8); change together with `hours`. */
    openingHours: {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    /**
     * Fixed official holidays ("MM-DD"), Labour Code art. 154(1), checked 2026-12-02. Easter
     * (Good Friday to Easter Monday) and the weekday that replaces a holiday falling on a
     * weekend are calculated in `src/lib/holidays.ts`. The status shows "out of hours" on them.
     */
    publicHolidays: [
      "01-01",
      "03-03",
      "05-01",
      "05-06",
      "05-24",
      "09-06",
      "09-22",
      "12-24",
      "12-25",
      "12-26",
    ],
    /** One-off days off the government declares (bridge days), as "YYYY-MM-DD". */
    extraDaysOff: [] as string[],
  },

  loans: [
    {
      slug: "ipotechni",
      name: "Ипотечни кредити",
      summary:
        "Финансиране за покупка, строителство или ремонт на жилище — със сравнение на офертите на банките за вашия профил.",
    },
    {
      slug: "refinansirane",
      name: "Рефинансиране",
      summary:
        "Прехвърляне на съществуващ кредит при по-изгодни условия — след прецизна сметка дали промяната наистина ви носи спестяване.",
    },
    {
      slug: "biznes",
      name: "Бизнес кредити",
      summary:
        "Оборотни и инвестиционни кредити за фирми и самоосигуряващи се лица, съобразени с паричния поток на бизнеса.",
    },
    {
      slug: "potrebitelski",
      name: "Потребителски кредити",
      summary:
        "Средства за лични цели, включително покупка на автомобил — самостоятелно или като допълнение към ипотечен кредит.",
    },
  ] satisfies Loan[],

  /**
   * Partner banks, list from the owner (BL-2, 2026-10-14; Investbank and ProCredit removed
   * 2026-11-27). Permission to use logos: O-4.
   */
  banks: [
    { id: "allianz", name: "Алианц Банк България", logo: "/banks/allianz.svg", size: [400, 99] },
    { id: "dcommerce", name: "Д Комерс Банк", logo: "/banks/dcommerce.svg", size: [221, 61] },
    { id: "dsk", name: "Банка ДСК", logo: "/banks/dsk.svg", size: [288, 288], tall: true },
    {
      id: "ubb",
      name: "ОББ",
      logo: "/banks/ubb.svg",
      size: [32, 25],
      tall: true,
      note: "Supplied file is the KBC group mark only, not the ОББ logo",
    },
    { id: "fibank", name: "Fibank", logo: "/banks/fibank.svg", size: [204, 48] },
    { id: "unicredit", name: "УниКредит Булбанк", logo: "/banks/unicredit.svg", size: [226, 25] },
    {
      id: "ccb",
      name: "Централна кооперативна банка",
      logo: "/banks/ccb.svg",
      size: [149, 58],
      note: "Only a white file was supplied; recoloured to ink — brand-colour file needed",
    },
    { id: "postbank", name: "Пощенска банка", logo: "/banks/postbank.svg", size: [224, 63] },
  ] satisfies Bank[],

  /** Calculators in menu order (FR-12…20). Draft hints — owner to review wording. */
  calculators: [
    {
      slug: "mesechna-vnoska",
      name: "Месечна вноска",
      hint: "Каква ще е вноската при вашата сума и срок",
      available: true,
    },
    {
      slug: "refinansirane",
      name: "Спестяване при рефинансиране",
      hint: "Колко печелите, ако смените кредита си",
      available: true,
    },
    {
      slug: "kolko-moga-da-iztegla",
      name: "Колко мога да изтегля",
      hint: "Максимален кредит според дохода ви",
      available: true,
    },
    {
      slug: "spored-vnoskata",
      name: "Кредит според вноската",
      hint: "Какъв кредит носи вноската, която искате да плащате",
      available: true,
    },
    {
      slug: "tekushta-lihva",
      name: "Каква лихва плащам",
      hint: "Реалната лихва по вашия текущ кредит",
      available: true,
    },
    {
      slug: "cena-na-kredita",
      name: "Цена на кредита",
      hint: "Общата сума, която ще върнете, и ГПР",
      available: true,
    },
    {
      slug: "taksi-pri-pokupka",
      name: "Такси при покупка на имот",
      hint: "Нотариални такси и местен данък",
      available: true,
    },
    {
      slug: "notarialni-taksi-ipoteka",
      name: "Нотариални такси при ипотека",
      hint: "Нотариус и вписване при кредит",
      available: true,
    },
    {
      slug: "cena-na-imota",
      name: "Колко ще ми струва имотът",
      hint: "Парите, от които се нуждаете в началото",
      available: true,
    },
  ] satisfies Calculator[],

  /**
   * BNB borrower-based limits for loans to households secured on Bulgarian residential property
   * (FR-14, FR-21). Never write these numbers in components; re-check before launch.
   */
  limits: {
    bnb: {
      /** DSTI-O: all debt payments ≤ this share of net monthly income. */
      dstiMax: 0.5,
      /** LTV-O: loan ≤ this share of the collateral value. */
      ltvMax: 0.85,
      /** Maximum contract term in years. */
      maxTermYears: 30,
      effective: "2024-10-01",
      source:
        "БНБ, прессъобщение от 11.09.2024 г. за изискванията към кредитите, обезпечени с жилищни имоти (bnb.bg)",
      checked: "2026-10-16",
    },
  },

  /**
   * Example starting values of the calculators (FR-12…20), final per owner 2026-10-21 (O-15).
   * Rates are neutral examples shown as „примерна“, not offers; fees default to 0 so nothing is
   * invented. The examples agree with each other: 90 000 € over 22 years at 523 €/month is 4.2 %,
   * the current rate in the refinancing example.
   */
  calculatorDefaults: {
    "mesechna-vnoska": { amount: 120000, years: 30, ratePct: 2.9 },
    refinansirane: {
      balance: 90000,
      years: 22,
      currentRatePct: 4.2,
      newRatePct: 2.9,
      switchingCosts: 600,
    },
    "kolko-moga-da-iztegla": { netIncome: 2600, otherPayments: 200, years: 30, ratePct: 2.9 },
    "spored-vnoskata": { payment: 700, years: 30, ratePct: 2.9 },
    "tekushta-lihva": { balance: 90000, payment: 523, years: 22 },
    "cena-na-kredita": {
      amount: 120000,
      years: 30,
      ratePct: 2.9,
      upfrontFeePct: 0,
      monthlyFee: 0,
      annualInsurance: 0,
    },
    // Fee calculators (FR-18…20): the tax rate starts at the office city's (tariffs.ts).
    "taksi-pri-pokupka": { price: 150000, taxAssessment: 0, transferTaxPct: officeCityTaxPct },
    "notarialni-taksi-ipoteka": { loanAmount: 120000 },
    "cena-na-imota": {
      price: 150000,
      downPayment: 30000,
      transferTaxPct: officeCityTaxPct,
      taxAssessment: 0,
    },
  },

  /** Consultation form options (FR-1). Values are stable ids sent to the API and the Sheet. */
  lead: {
    /** Loan products plus „Друго“; loan pages pre-select their own slug (FR-7). */
    products: [
      { value: "ipotechni", label: "Ипотечен" },
      { value: "refinansirane", label: "Рефинансиране" },
      { value: "biznes", label: "Бизнес" },
      { value: "potrebitelski", label: "Потребителски" },
      { value: "drugo", label: "Друго" },
    ],
    methods: [
      { value: "telefon", label: "Телефон" },
      { value: "viber", label: "Viber" },
      { value: "whatsapp", label: "WhatsApp" },
      { value: "ofis", label: "Среща в офиса" },
      { value: "video", label: "Видео разговор" },
    ],
    /** Follow the working hours (office.hours, confirmed 2026-10-17): change both together. */
    timeSlots: [
      { value: "vsyako", label: "Всяко време" },
      { value: "9-12", label: "9–12 ч." },
      { value: "12-14", label: "12–14 ч." },
      { value: "14-19", label: "14–19 ч." },
    ],
    maxAmount: 10_000_000,
    privacyHref: "/poveritelnost",
    thanksHref: "/blagodarim",
  },

  /** Seasonal decorations; each shows only inside its "MM-DD" range (Europe/Sofia). */
  seasonal: {
    christmasHat: { from: "12-01", to: "01-06" },
  },

  /** Primary call to action, used by header, mobile bar, footer (NAV-2). */
  consultation: {
    label: "Безплатна консултация",
    href: "/konsultacia",
  },

  /** Mega-menu side panel (NAV-3, CONTENT.md §1). */
  loansMenuAside: {
    title: "Не знаете кой кредит ви трябва?",
    text: "Разкажете ми целта си и ще ви покажа какви варианти имате.",
  },

  /** Footer link columns (FT-1). Home anchors work from every page (NAV-8). */
  footerInfo: [
    { label: "За мен", href: "/#za-men" },
    { label: "Процесът", href: "/#proces" },
    { label: "Отзиви", href: "/#otzivi" },
    { label: "Въпроси", href: "/#vaprosi" },
    { label: "Безплатна консултация", href: "/konsultacia" },
    { label: "Контакти", href: "/kontakti" },
  ] satisfies FooterLink[],

  legalLinks: [
    { label: "Поверителност", href: "/poveritelnost" },
    { label: "Общи условия", href: "/obshti-usloviya" },
    { label: "Бисквитки", href: "/biskvitki" },
    { label: "Настройки на бисквитките", href: "/biskvitki", action: "consent" },
  ] satisfies FooterLink[],

  /** Home sections the header scroll-spy follows (NAV-8). */
  spySections: ["za-men", "otzivi", "vaprosi"],

  /** Header navigation, in order (NAV-2). */
  nav: [
    { kind: "menu", label: "Кредити", menu: "loans", href: "/krediti" },
    { kind: "menu", label: "Калкулатори", menu: "calculators", href: "/kalkulatori" },
    { kind: "link", label: "За мен", href: "/#za-men" },
    { kind: "link", label: "Отзиви", href: "/#otzivi" },
    { kind: "link", label: "Въпроси", href: "/#vaprosi" },
    { kind: "link", label: "Контакти", href: "/kontakti" },
  ] satisfies NavItem[],
} as const;

export type Site = typeof site;
