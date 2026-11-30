import SafetyGateway from "@/components/screens/SafetyGateway";
import { loadLines } from "@/lib/load";

export default async function SafetyPage() {
  return <SafetyGateway data={{ lines: await loadLines(6) }} />;
}
