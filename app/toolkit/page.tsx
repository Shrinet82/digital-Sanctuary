import Toolkit from "@/components/screens/Toolkit";
import { loadVault } from "@/lib/load";

export default async function ToolkitPage() {
  return <Toolkit data={await loadVault()} />;
}
