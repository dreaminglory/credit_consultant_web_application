"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { availabilityCopy as copy } from "@/content/lead";
import { cn } from "@/lib/cn";
import { availability } from "@/lib/sofiaTime";

/** Re-renders once a minute so the status flips at opening and closing time. */
const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
};
/** The current minute: a stable snapshot between ticks. */
const currentMinute = () => Math.floor(Date.now() / 60_000);
const onServer = () => null;

type AvailabilityStatusProps = { tone?: "light" | "dark"; className?: string };

/**
 * "На линия съм сега" / "Извън работно време съм…" next to the contact buttons (1b). The time
 * is read in the browser (pages are static); the server HTML keeps the space empty, at a fixed
 * height, so nothing shifts when it appears.
 */
export function AvailabilityStatus({ tone = "light", className }: AvailabilityStatusProps) {
  const minute = useSyncExternalStore(subscribe, currentMinute, onServer);
  const now =
    minute === null ? null : availability(new Date(minute * 60_000), site.office.openingHours);

  let title = "";
  let hint = "";
  if (now?.open) {
    title = copy.open;
    hint = copy.openHint;
  } else if (now) {
    const when = now.nextIsToday
      ? copy.today
      : now.nextIsTomorrow
        ? copy.tomorrow
        : copy.onDay[now.nextWeekday];
    title = copy.closed;
    hint = `${copy.closedHint} ${when} ${copy.after} ${now.opens}.`;
  }

  return (
    <div className={cn("flex min-h-12 items-start gap-3", className)}>
      {now && (
        <>
          <span className="relative mt-1.5 flex size-2.5 shrink-0" aria-hidden="true">
            {now.open && (
              <span className="absolute inset-0 rounded-full bg-online opacity-60 motion-safe:animate-ping" />
            )}
            <span
              className={cn(
                "relative size-2.5 rounded-full",
                now.open ? "bg-online" : tone === "dark" ? "bg-haze" : "bg-muted",
              )}
            />
          </span>
          <p className="leading-snug">
            <span className="font-semibold">{title}</span>
            <span className={cn("block text-[15px]", tone === "dark" ? "text-haze" : "text-muted")}>
              {hint}
            </span>
          </p>
        </>
      )}
    </div>
  );
}
