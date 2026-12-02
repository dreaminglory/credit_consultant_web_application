import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { bulgarianDaysOff, dayOffChecker, orthodoxEaster } from "./holidays";

const fixed = site.office.publicHolidays;

describe("orthodoxEaster", () => {
  it.each([
    [2024, "2024-05-05"],
    [2025, "2025-04-20"],
    [2026, "2026-04-12"],
    [2027, "2027-05-02"],
  ])("%i → %s", (year, iso) => {
    expect(orthodoxEaster(year).toISOString().slice(0, 10)).toBe(iso);
  });
});

describe("bulgarianDaysOff", () => {
  it("includes Good Friday to Easter Monday", () => {
    const off = bulgarianDaysOff(2026, fixed);
    for (const day of ["2026-04-10", "2026-04-11", "2026-04-12", "2026-04-13"]) {
      expect(off.has(day)).toBe(true);
    }
    expect(off.has("2026-04-14")).toBe(false);
  });

  it("moves a weekend holiday to the next working day", () => {
    // 2026: 3 March is a Tuesday (no shift); 6 September is a Sunday → Monday 7 September
    const off = bulgarianDaysOff(2026, fixed);
    expect(off.has("2026-03-03")).toBe(true);
    expect(off.has("2026-03-04")).toBe(false);
    expect(off.has("2026-09-07")).toBe(true);
  });

  it("chains Christmas over a weekend onto consecutive weekdays", () => {
    // 2027: 25 Dec is a Saturday, 26 Dec a Sunday → Monday 27 and Tuesday 28 off
    const off = bulgarianDaysOff(2027, fixed);
    expect(off.has("2027-12-27")).toBe(true);
    expect(off.has("2027-12-28")).toBe(true);
    expect(off.has("2027-12-29")).toBe(false);
  });
});

describe("dayOffChecker", () => {
  it("adds government-declared extra days", () => {
    const isDayOff = dayOffChecker(fixed, ["2026-12-31"]);
    expect(isDayOff("2026-12-31")).toBe(true);
    expect(isDayOff("2026-12-30")).toBe(false);
    expect(isDayOff("2027-01-01")).toBe(true);
  });
});
