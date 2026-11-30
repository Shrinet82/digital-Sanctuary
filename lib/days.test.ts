import { describe, expect, it } from "vitest";
import { addDays, daysBetween, dayInTz, dominantMood, isDay, localDay, pathDayFor } from "./days";

describe("day helpers", () => {
  it("formats a local day", () => {
    expect(localDay(new Date(2026, 9, 11))).toBe("2026-10-11");
  });
  it("adds days across month and year boundaries", () => {
    expect(addDays("2026-10-31", 1)).toBe("2026-11-01");
    expect(addDays("2026-01-01", -1)).toBe("2025-12-31");
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
  });
  it("counts days between", () => {
    expect(daysBetween("2026-10-01", "2026-10-11")).toBe(10);
  });
  it("resolves the day in a timezone and falls back on a bad one", () => {
    const now = new Date("2026-10-11T20:00:00Z"); // already the 12th in Kolkata
    expect(dayInTz("Asia/Kolkata", now)).toBe("2026-10-12");
    expect(dayInTz("America/New_York", now)).toBe("2026-10-11");
    expect(dayInTz("not/a-zone", now)).toBe("2026-10-12");
    expect(dayInTz(undefined, now)).toBe("2026-10-12");
  });
  it("validates day strings", () => {
    expect(isDay("2026-10-11")).toBe(true);
    expect(isDay("11/10/2026")).toBe(false);
    expect(isDay(42)).toBe(false);
  });
});

describe("dominantMood", () => {
  it("is null with no check-ins", () => {
    expect(dominantMood([])).toBeNull();
  });
  it("takes the most frequent mood", () => {
    expect(dominantMood(["low", "okay", "low"])).toBe("low");
  });
  it("breaks ties toward the latest check-in", () => {
    expect(dominantMood(["low", "okay"])).toBe("okay");
    expect(dominantMood(["good", "rough", "good", "rough"])).toBe("rough");
  });
});

describe("pathDayFor", () => {
  it("is day 1 on the start date and 14 on the last", () => {
    expect(pathDayFor("2026-10-01", "2026-10-01")).toBe(1);
    expect(pathDayFor("2026-10-01", "2026-10-14")).toBe(14);
  });
  it("is null before the start, after day 14, or with no start", () => {
    expect(pathDayFor("2026-10-01", "2026-09-30")).toBeNull();
    expect(pathDayFor("2026-10-01", "2026-10-15")).toBeNull();
    expect(pathDayFor(null, "2026-10-01")).toBeNull();
  });
});
