"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { dayOffChecker } from "@/lib/holidays";
import { availability, type Availability } from "@/lib/sofiaTime";

/** Re-renders once a minute so the status flips at opening and closing time. */
const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
};
/** The current minute: a stable snapshot between ticks. */
const currentMinute = () => Math.floor(Date.now() / 60_000);
const onServer = () => null;

const isDayOff = dayOffChecker(site.office.publicHolidays, site.office.extraDaysOff);

/**
 * Her working-hours status right now (Sofia time, weekends and public holidays off). `null` on
 * the server and during hydration: pages are static, so the time is only read in the browser.
 */
export function useAvailability(): Availability | null {
  const minute = useSyncExternalStore(subscribe, currentMinute, onServer);
  return minute === null
    ? null
    : availability(new Date(minute * 60_000), site.office.openingHours, isDayOff);
}
