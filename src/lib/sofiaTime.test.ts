import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { dayOffChecker } from "./holidays";
import { availability, isInDayRange, sofiaMoment } from "./sofiaTime";

const hours = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: "09:00",
  closes: "19:00",
};

describe("sofiaMoment", () => {
  it("converts UTC to Sofia time (UTC+2 in winter)", () => {
    // Wednesday 2 Dec 2026, 08:30 UTC = 10:30 in Sofia
    expect(sofiaMoment(new Date("2026-12-02T08:30:00Z"))).toEqual({
      year: 2026,
      month: 12,
      day: 2,
      weekday: 3,
      minutes: 630,
    });
  });

  it("rolls over to the next day in Sofia before UTC does", () => {
    // 31 Dec 23:30 UTC = 1 Jan 01:30 in Sofia
    expect(sofiaMoment(new Date("2026-12-31T23:30:00Z"))).toMatchObject({
      year: 2027,
      month: 1,
      day: 1,
    });
  });
});

describe("isInDayRange", () => {
  const xmas = { from: "12-01", to: "01-06" };
  it.each([
    ["2026-11-30T12:00:00Z", false],
    ["2026-12-01T12:00:00Z", true],
    ["2026-12-25T12:00:00Z", true],
    ["2027-01-06T12:00:00Z", true],
    ["2027-01-07T12:00:00Z", false],
    ["2027-07-01T12:00:00Z", false],
  ])("%s → %s for a range over New Year", (iso, expected) => {
    expect(isInDayRange(new Date(iso), xmas)).toBe(expected);
  });

  it("handles a range inside one year", () => {
    const summer = { from: "06-01", to: "08-31" };
    expect(isInDayRange(new Date("2026-07-15T12:00:00Z"), summer)).toBe(true);
    expect(isInDayRange(new Date("2026-09-01T12:00:00Z"), summer)).toBe(false);
  });
});

describe("availability", () => {
  it("is open during working hours", () => {
    // Wed 10:30 Sofia
    expect(availability(new Date("2026-12-02T08:30:00Z"), hours)).toEqual({ open: true });
  });

  it("before opening → later today", () => {
    // Wed 07:00 Sofia
    expect(availability(new Date("2026-12-02T05:00:00Z"), hours)).toMatchObject({
      open: false,
      nextIsToday: true,
      nextWeekday: 3,
    });
  });

  it("after closing on a weekday → tomorrow", () => {
    // Wed 19:00 Sofia exactly (closing time is exclusive)
    expect(availability(new Date("2026-12-02T17:00:00Z"), hours)).toMatchObject({
      open: false,
      nextIsTomorrow: true,
      nextWeekday: 4,
    });
  });

  it("Friday evening → Monday", () => {
    // Fri 4 Dec 20:00 Sofia
    expect(availability(new Date("2026-12-04T18:00:00Z"), hours)).toMatchObject({
      open: false,
      nextIsToday: false,
      nextIsTomorrow: false,
      nextWeekday: 1,
    });
  });

  describe("with public holidays", () => {
    const isDayOff = dayOffChecker(site.office.publicHolidays);

    it("is closed on a weekday holiday during working hours", () => {
      // Thu 24 Dec 2026, 12:00 Sofia → next working day is Tue 29 Dec (28th replaces Sat 26th)
      expect(availability(new Date("2026-12-24T10:00:00Z"), hours, isDayOff)).toEqual({
        open: false,
        nextWeekday: 2,
        nextIsToday: false,
        nextIsTomorrow: false,
        opens: "09:00",
      });
    });

    it("the day before a holiday points past it", () => {
      // Wed 23 Dec 2026, 20:00 Sofia → not "tomorrow"
      expect(availability(new Date("2026-12-23T18:00:00Z"), hours, isDayOff)).toMatchObject({
        nextIsTomorrow: false,
        nextWeekday: 2,
      });
    });

    it("an ordinary weekday stays open", () => {
      expect(availability(new Date("2026-12-02T08:30:00Z"), hours, isDayOff)).toEqual({
        open: true,
      });
    });
  });

  it("Sunday → Monday is tomorrow", () => {
    // Sun 6 Dec 12:00 Sofia
    expect(availability(new Date("2026-12-06T10:00:00Z"), hours)).toMatchObject({
      nextIsTomorrow: true,
      nextWeekday: 1,
    });
  });
});
