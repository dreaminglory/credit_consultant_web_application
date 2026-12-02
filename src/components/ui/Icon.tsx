import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Line icons (24 px grid, 1.75 stroke) drawn for this site; no icon library (dependency rule). */
const paths = {
  /** House with chimney and arched door (mortgages). */
  home: "M3.5 11.2 12 4.2l8.5 7M16.5 7.4V5h2v4.1M5.5 9.6V20h13V9.6M10 20v-5.2a2 2 0 0 1 4 0V20",
  /** Two opposing arrows: the loan moves from one bank to another (refinancing). */
  refresh: "M4.5 8.5h14M15 5l3.5 3.5L15 12M19.5 15.5h-14M9 12l-3.5 3.5L9 19",
  /** Rounded briefcase with handle and clasp (business loans). */
  briefcase:
    "M5 8.5h14a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18v-8A1.5 1.5 0 0 1 5 8.5zM9 8.5v-2A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5v2M3.5 13.5h7M13.5 13.5h7M10.5 12.2h3v2.6h-3z",
  /** Wallet with flap and card pocket (consumer loans). */
  wallet:
    "M5.5 7.5h12A1.5 1.5 0 0 1 19 9v2M19 15.5V18a1.5 1.5 0 0 1-1.5 1.5h-12a2 2 0 0 1-2-2v-10M3.5 7.5a2 2 0 0 1 2-2h10v2M14.5 11h6v4.5h-6a2.25 2.25 0 0 1 0-4.5zM16.8 13.25h.01",
  /** Calendar with payment days (monthly payment calculator). */
  calendar:
    "M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM4 10h16M8.5 4v4M15.5 4v4M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 16.8h.01M12 16.8h.01",
  /** Falling line (lower payment after refinancing). */
  trendDown: "M4 7l5.5 5.5 3.5-3.5 7 7M20 11v5h-5",
  /** Banknote (how much can I borrow on my income). */
  banknote:
    "M4.5 7h15A1 1 0 0 1 20.5 8v8a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM7 12h.01M17 12h.01",
  /** Stack of coins (loan size from the payment). */
  coins:
    "M12 4.5c3.6 0 6.5 1.1 6.5 2.5S15.6 9.5 12 9.5 5.5 8.4 5.5 7 8.4 4.5 12 4.5zM5.5 7v5c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5V7M5.5 12v5c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-5",
  /** Percent sign in a circle (what rate am I paying). */
  percent:
    "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM9 15l6-6M9.5 8.7a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6zM14.5 13.7a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z",
  /** Receipt with a torn edge (full cost of the loan, ГПР). */
  receipt: "M6 3.5h12v17l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3-2 1.3zM9 8h6M9 11.5h6M9 15h3.5",
  /** Public building with columns (municipal tax and fees on a purchase). */
  landmark: "M3.5 9.5 12 4.5l8.5 5M5 9.5h14M6.5 9.5V17M10 9.5V17M14 9.5V17M17.5 9.5V17M4 19.5h16",
  /** Notary stamp (notary fees). */
  stamp:
    "M12 4a2.5 2.5 0 0 0-1.5 4.5l-.5 3.5h4l-.5-3.5A2.5 2.5 0 0 0 12 4zM5 12h14v3.5H5zM6.5 19h11",
  /** Key (cash needed to buy the property). */
  key: "M8.5 10.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11.3 11.7 19 4M16 7l2.5 2.5M13.5 9.5l1.8 1.8",
  calculator:
    "M6.5 3.5h11v17h-11zM9 7h6M9 11h.01M12 11h.01M15 11h.01M9 14.5h.01M12 14.5h.01M15 14.5h.01M9 18h.01M12 18h6",
  chevron: "m7 10 5 5 5-5",
  menu: "M4 8h16M4 16h16",
  close: "m6 6 12 12M18 6 6 18",
  phone:
    "M6.5 4h3l1.5 4-2 1.5a10 10 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 4.5 6a2 2 0 0 1 2-2z",
  arrow: "M5 12h14m-5-5 5 5-5 5",
  chat: "M5 6h14v9.5h-8.5L6.5 19v-3.5H5zM9 10h6",
  compare: "M4 19.5h16M7 19.5v-6M12 19.5v-12M17 19.5v-9",
  badge: "M12 4.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15zM8.5 12.2l2.4 2.4 4.6-4.9",
  document: "M7 3.5h7l4 4v13H7zM14 3.5v4h4M9.5 12h6M9.5 15.5h6",
  shield: "M12 3.5 5.5 6v5.5c0 4 2.7 7.2 6.5 9 3.8-1.8 6.5-5 6.5-9V6zM9 12l2.2 2.2L15.5 10",
  pen: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
  /** Paint roller. */
  roller: "M5 4.5h11v4H5zM16 6.5h2.5V11H11v2.5M9 13.5h3.5V20H9z",
  /** Brick wall. */
  bricks: "M4 6h16v4H4zM4 10h7v4H4zM11 10h9v4h-9zM4 14h16v4H4zM11 6v4M7.5 14v4M15.5 14v4",
  support: "M12 19.5s-7-4.3-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.3c0 4.9-7 9.2-7 9.2z",
} as const;

export type IconName = keyof typeof paths;

type IconProps = Omit<ComponentProps<"svg">, "children"> & { name: IconName };

/** 20 px unless `className` sets a `size-*`. Decorative by default (`aria-hidden`); pair with visible text or an aria-label on the parent. */
export function Icon({ name, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn(!className?.includes("size-") && "size-5", className)}
      {...props}
    >
      <path d={paths[name]} />
    </svg>
  );
}
