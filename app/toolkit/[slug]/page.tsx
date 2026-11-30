import { notFound } from "next/navigation";
import PasscodeLock from "@/components/screens/PasscodeLock";
import { TOOL_SCREENS } from "@/components/screens/routes";
import { isLocked, loadContextLog, loadVault } from "@/lib/load";

/** Each toolkit screen is its own chunk, loaded only when its route is hit. */
const LOADERS: Record<string, () => Promise<{ default: React.ComponentType<any> }>> = {
  GroundSettle: () => import("@/components/screens/GroundSettle"),
  Wave: () => import("@/components/screens/Wave"),
  FiveSenses: () => import("@/components/screens/FiveSenses"),
  BodySettle: () => import("@/components/screens/BodySettle"),
  CoolStorm: () => import("@/components/screens/CoolStorm"),
  Blocking: () => import("@/components/screens/Blocking"),
  TaskDecomp: () => import("@/components/screens/TaskDecomp"),
  PriorityLens: () => import("@/components/screens/PriorityLens"),
  TimeContainer: () => import("@/components/screens/TimeContainer"),
  FocusSetup: () => import("@/components/screens/FocusSetup"),
  SmallAction: () => import("@/components/screens/SmallAction"),
  ValuesAction: () => import("@/components/screens/ValuesAction"),
  BeforeAfter: () => import("@/components/screens/BeforeAfter"),
  GentleRhythm: () => import("@/components/screens/GentleRhythm"),
  EnergyWeek: () => import("@/components/screens/EnergyWeek"),
  CardDeck: () => import("@/components/screens/CardDeck"),
  WorrySorter: () => import("@/components/screens/WorrySorter"),
  WorryWindow: () => import("@/components/screens/WorryWindow"),
  ProblemLadder: () => import("@/components/screens/ProblemLadder"),
  TriggerMap: () => import("@/components/screens/TriggerMap"),
  MooringLines: () => import("@/components/screens/MooringLines"),
  ContextLog: () => import("@/components/screens/ContextLog"),
  LapseReview: () => import("@/components/screens/LapseReview"),
  WsThought: () => import("@/components/screens/WsThought"),
  WsABC: () => import("@/components/screens/WsABC"),
  WsExperiment: () => import("@/components/screens/WsExperiment"),
  WsOpposite: () => import("@/components/screens/WsOpposite"),
};

const VAULT_TOOLS = new Set(["TriggerMap", "MooringLines", "ContextLog", "LapseReview"]);

export default async function ToolPage({ params }: { params: { slug: string } }) {
  const stem = Object.keys(TOOL_SCREENS).find((k) => TOOL_SCREENS[k] === params.slug);
  if (!stem || !LOADERS[stem]) notFound();
  if (VAULT_TOOLS.has(stem) && (await isLocked())) return <PasscodeLock what="The Vault" />;
  const Screen = (await LOADERS[stem]()).default;
  const data = stem === "ContextLog" ? await loadContextLog() : VAULT_TOOLS.has(stem) ? await loadVault() : undefined;
  return <Screen data={data} />;
}
