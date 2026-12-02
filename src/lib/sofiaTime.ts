/**
 * Calendar helpers that read the current moment in Europe/Sofia (CLAUDE.md conventions), so a
 * visitor abroad sees the same season and working-hours status as one in Bulgaria.
 */

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const parts = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Sofia",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  weekday: "long",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
});

export type SofiaMoment = {
  year: number;
  month: number;
  day: number;
  /** 0 = Sunday … 6 = Saturday. */
  weekday: number;
  /** Minutes since midnight. */
  minutes: number;
};

export function sofiaMoment(date: Date): SofiaMoment {
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.formatToParts(date).find((p) => p.type === type)?.value ?? "";
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    weekday: WEEKDAYS.indexOf(get("weekday")),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

/** "MM-DD" inclusive range; may wrap over New Year ("12-01" … "01-06"). */
export type DayRange = { from: string; to: string };

const dayKey = (m: number, d: number) => m * 100 + d;
const parseKey = (mmdd: string) => {
  const [m, d] = mmdd.split("-").map(Number);
  return dayKey(m, d);
};

export function isInDayRange(date: Date, range: DayRange): boolean {
  const { month, day } = sofiaMoment(date);
  const today = dayKey(month, day);
  const from = parseKey(range.from);
  const to = parseKey(range.to);
  return from <= to ? today >= from && today <= to : today >= from || today <= to;
}

export type OpeningHours = { days: readonly string[]; opens: string; closes: string };

export type Availability =
  | { open: true }
  /** Closed: when she is next available, as a weekday index and opening time. */
  | {
      open: false;
      nextWeekday: number;
      nextIsToday: boolean;
      nextIsTomorrow: boolean;
      opens: string;
    };

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Is it working hours in Sofia now, and if not, when do they start next? `isDayOff` gets each
 * calendar day as "YYYY-MM-DD" and marks public holidays (see `dayOffChecker` in holidays.ts).
 */
export function availability(
  date: Date,
  hours: OpeningHours,
  isDayOff: (day: string) => boolean = () => false,
): Availability {
  const now = sofiaMoment(date);
  const openDays = hours.days.map((d) => WEEKDAYS.indexOf(d));
  const opens = toMinutes(hours.opens);
  const closes = toMinutes(hours.closes);

  /** The Sofia calendar day `offset` days from today, and whether she works on it. */
  const day = (offset: number) => {
    const d = new Date(Date.UTC(now.year, now.month - 1, now.day + offset));
    const weekday = d.getUTCDay();
    return {
      weekday,
      works: openDays.includes(weekday) && !isDayOff(d.toISOString().slice(0, 10)),
    };
  };

  if (day(0).works && now.minutes >= opens && now.minutes < closes) return { open: true };

  // Two weeks covers Easter or Christmas next to a weekend.
  for (let offset = 0; offset <= 14; offset++) {
    const { weekday, works } = day(offset);
    if (!works) continue;
    if (offset === 0 && now.minutes >= opens) continue;
    return {
      open: false,
      nextWeekday: weekday,
      nextIsToday: offset === 0,
      nextIsTomorrow: offset === 1,
      opens: hours.opens,
    };
  }
  // No open days configured: treat as "next Monday" so the UI never breaks.
  return {
    open: false,
    nextWeekday: 1,
    nextIsToday: false,
    nextIsTomorrow: false,
    opens: hours.opens,
  };
}
