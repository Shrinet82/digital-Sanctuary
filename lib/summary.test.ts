import { describe, expect, it } from "vitest";
import { summarize } from "./summary";

describe("summarize", () => {
  it("counts days, moods, and the most common feelings without grading anything", () => {
    const s = summarize({
      checkIns: [
        { day: "2026-10-01", mood: "low", loudest: ["anxious", "cant_sleep"], context: ["Slept badly"], one_word: "tired" },
        { day: "2026-10-01", mood: "flat", loudest: ["anxious"], context: [], one_word: null },
        { day: "2026-10-03", mood: "okay", loudest: [], context: ["Slept badly", "Work"], one_word: "tired" },
      ],
      entries: [{ kind: "ground-and-settle" }, { kind: "ground-and-settle" }, { kind: "card-deck" }],
    });
    expect(s.daysLogged).toBe(2);
    expect(s.checkIns).toBe(3);
    expect(s.moods.find((m) => m.mood === "low")?.count).toBe(1);
    expect(s.loudest[0]).toEqual({ label: "Anxious", count: 2 });
    expect(s.context[0]).toEqual({ label: "Slept badly", count: 2 });
    expect(s.words).toEqual(["tired"]);
    expect(s.tried[0]).toEqual({ label: "Ground & Settle", count: 2 });
  });
  it("handles an empty stretch", () => {
    const s = summarize({ checkIns: [], entries: [] });
    expect(s.daysLogged).toBe(0);
    expect(s.loudest).toEqual([]);
  });
});
