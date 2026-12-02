"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { isInDayRange } from "@/lib/sofiaTime";

const subscribe = () => () => {};
const inSeason = () => isInDayRange(new Date(), site.seasonal.christmasHat);
const onServer = () => false;

/**
 * Seasonal hat that sits on the corner of a card (Home hero portrait). Pages are static, so the
 * date check runs in the browser: the hat appears from 1 Dec to 6 Jan without a redeploy and
 * the server HTML never contains it (no hydration mismatch). Purely decorative.
 */
export function ChristmasHat({ className }: { className?: string }) {
  // false in the server HTML, the real answer in the browser (the date is browser-only state).
  const show = useSyncExternalStore(subscribe, inSeason, onServer);
  if (!show) return null;

  return (
    <svg
      viewBox="0 0 120 104"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "pointer-events-none absolute z-10 drop-shadow-[0_6px_10px_rgb(14_22_21/0.25)]",
        "hat-in",
        className,
      )}
    >
      {/* Body: rises from the brim, peaks and flops over to the right. */}
      <path
        d="M14 78C18 50 36 20 68 12c20-5 36 8 38 28-8-9-20-11-27-3 4 15 9 29 13 41z"
        className="fill-festive"
      />
      {/* Shadow plane on the far side of the fold. */}
      <path
        d="M79 37c4 15 9 29 13 41H70c2-16 3-31 9-41zM68 12c20-5 36 8 38 28-8-9-20-11-27-3-2-11-6-19-11-25z"
        className="fill-festive-deep"
      />
      {/* Fur brim. */}
      <rect x="4" y="70" width="98" height="24" rx="12" className="fill-white" />
      <path d="M10 88c26 5 62 5 86 0v2c-2 4-6 4-8 4H16c-4 0-6-2-6-6z" className="fill-sand" />
      {/* Pom-pom. */}
      <circle cx="106" cy="44" r="12" className="fill-white" />
      <circle cx="109" cy="48" r="6" className="fill-sand" opacity="0.7" />
    </svg>
  );
}
