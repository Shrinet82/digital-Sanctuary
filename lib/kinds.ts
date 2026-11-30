/** Human titles for toolkit entry kinds (the slug stored in entries.kind). */
export const KIND_TITLES: Record<string, string> = {
  "ground-and-settle": "Ground & Settle",
  "ride-the-wave": "Ride the Wave",
  "five-senses": "5-4-3-2-1",
  "body-settle": "Body Settle",
  "cool-the-storm": "Cool the Storm",
  "whats-blocking-me": "What's Blocking Me?",
  "task-decomposer": "Task Decomposer",
  "priority-lens": "Priority Lens",
  "time-container": "Time Container",
  "focus-setup": "Focus Setup",
  "body-double": "Body Double",
  "one-small-action": "One Small Action",
  "values-to-action": "Values to Action",
  "before-after": "Before / After",
  "gentle-rhythm": "Gentle Rhythm",
  "energy-aware-week": "Energy-Aware Week",
  "card-deck": "Card Deck",
  "worry-sorter": "Worry Sorter",
  "worry-window": "Worry Window",
  "problem-ladder": "Problem Ladder",
  "thought-record": "Thought Record",
  "abc-model": "ABC Model",
  "behavioural-experiment": "Behavioural Experiment",
  "opposite-action": "Opposite Action",
};

/** One plain-language outcome for a saved entry, from its own before/after numbers when it has them. */
export function outcomeOf(data: unknown): string {
  const d = (data ?? {}) as { before?: unknown; after?: unknown };
  if (typeof d.before === "number" && typeof d.after === "number") {
    if (d.after < d.before) return "helped";
    if (d.after === d.before) return "no change";
    return "harder";
  }
  return "done";
}
