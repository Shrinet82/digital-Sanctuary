import Patterns from "@/components/screens/Patterns";
import { loadYear } from "@/lib/load";

export default async function PatternsPage() {
  return <Patterns data={await loadYear()} />;
}
