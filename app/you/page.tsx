import You from "@/components/screens/You";
import { loadYou } from "@/lib/load";

export default async function YouPage() {
  return <You data={await loadYou()} />;
}
