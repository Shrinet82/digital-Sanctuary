/** Maps design-canvas screen files to app routes. Toolkit screens live under /toolkit/<slug>. */
export const TOOL_SCREENS: Record<string, string> = {
  GroundSettle: "ground-and-settle",
  Wave: "ride-the-wave",
  FiveSenses: "five-senses",
  BodySettle: "body-settle",
  CoolStorm: "cool-the-storm",
  Blocking: "whats-blocking-me",
  TaskDecomp: "task-decomposer",
  PriorityLens: "priority-lens",
  TimeContainer: "time-container",
  FocusSetup: "focus-setup",
  BodyDouble: "body-double",
  SmallAction: "one-small-action",
  ValuesAction: "values-to-action",
  BeforeAfter: "before-after",
  GentleRhythm: "gentle-rhythm",
  EnergyWeek: "energy-aware-week",
  CardDeck: "card-deck",
  WorrySorter: "worry-sorter",
  WorryWindow: "worry-window",
  ProblemLadder: "problem-ladder",
  TriggerMap: "trigger-map",
  MooringLines: "mooring-lines",
  ContextLog: "context-log",
  LapseReview: "lapse-review",
  WsThought: "thought-record",
  WsABC: "abc-model",
  WsExperiment: "behavioural-experiment",
  WsOpposite: "opposite-action",
};

const PAGES: Record<string, string> = {
  Main: "/today",
  Ledger: "/ledger",
  Toolkit: "/toolkit",
  Records: "/today/add",
  Patterns: "/patterns",
  You: "/you",
  Landing: "/",
  Auth: "/login",
  SafetyGateway: "/safety",
  SafetyNetBuild: "/safety-net",
  PathView: "/path",
  PasscodeLock: "/passcode",
  VaultConsent: "/vault",
};

/** "GroundSettle.dc.html" -> "/toolkit/ground-and-settle"; anything else is returned as-is. */
export function routeFor(href: string): string {
  const m = /^(?:.*\/)?(?:Desk)?([A-Za-z]+)\.dc\.html$/.exec(href);
  if (!m) return href;
  const stem = m[1];
  if (PAGES[stem]) return PAGES[stem];
  if (TOOL_SCREENS[stem]) return `/toolkit/${TOOL_SCREENS[stem]}`;
  return href;
}
