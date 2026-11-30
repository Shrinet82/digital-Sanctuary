import PathView from "@/components/screens/PathView";
import { loadPath } from "@/lib/load";

export default async function PathPage() {
  const { today } = await loadPath();
  return <PathView today={today} />;
}
