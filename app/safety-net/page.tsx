import SafetyNetBuild from "@/components/screens/SafetyNetBuild";
import { loadSafetyNet } from "@/lib/load";

export default async function SafetyNetPage() {
  return <SafetyNetBuild data={await loadSafetyNet()} />;
}
