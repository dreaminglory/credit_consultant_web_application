/**
 * Bulgarian official days off, for the working-hours status. Fixed dates come from config
 * (`site.office.publicHolidays`); Easter moves every year and is calculated here.
 */

/** "YYYY-MM-DD" for a UTC calendar date. */
const isoDay = (date: Date) => date.toISOString().slice(0, 10);

const utcDate = (year: number, month: number, day: number) =>
  new Date(Date.UTC(year, month - 1, day));

/**
 * Orthodox Easter Sunday (Gregorian date), Meeus' Julian algorithm plus the 13-day calendar
 * offset that holds for 1900–2099.
 */
export function orthodoxEaster(year: number): Date {
  const a = year % 4;
  const b = year % 7;
  const c = year % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31);
  const day = ((d + e + 114) % 31) + 1;
  return utcDate(year, month, day + 13);
}

const isWeekend = (date: Date) => date.getUTCDay() === 0 || date.getUTCDay() === 6;

/**
 * Every official day off in a year as "YYYY-MM-DD":
 * - the fixed holidays ("MM-DD");
 * - Good Friday, Holy Saturday, Easter Sunday and Easter Monday;
 * - for a fixed holiday that falls on a Saturday or Sunday, the first working day after it
 *   (Labour Code art. 154(2); Easter is excluded from this rule).
 */
export function bulgarianDaysOff(year: number, fixed: readonly string[]): Set<string> {
  const off = new Set<string>();
  const easter = orthodoxEaster(year);
  for (const shift of [-2, -1, 0, 1]) {
    off.add(isoDay(new Date(easter.getTime() + shift * 86_400_000)));
  }

  const fixedDates = fixed
    .map((mmdd) => {
      const [month, day] = mmdd.split("-").map(Number);
      return utcDate(year, month, day);
    })
    .sort((x, y) => x.getTime() - y.getTime());
  for (const date of fixedDates) off.add(isoDay(date));

  // In date order, so 24–26 December over a weekend moves to consecutive weekdays.
  for (const date of fixedDates) {
    if (!isWeekend(date)) continue;
    const next = new Date(date);
    do next.setUTCDate(next.getUTCDate() + 1);
    while (isWeekend(next) || off.has(isoDay(next)));
    off.add(isoDay(next));
  }
  return off;
}

/**
 * A predicate for `availability()`: is this "YYYY-MM-DD" an official day off? `extra` holds
 * one-off days the government declares (bridge days), as "YYYY-MM-DD".
 */
export function dayOffChecker(fixed: readonly string[], extra: readonly string[] = []) {
  const byYear = new Map<number, Set<string>>();
  const extraDays = new Set(extra);
  return (day: string) => {
    if (extraDays.has(day)) return true;
    const year = Number(day.slice(0, 4));
    let off = byYear.get(year);
    if (!off) {
      off = bulgarianDaysOff(year, fixed);
      byYear.set(year, off);
    }
    return off.has(day);
  };
}
