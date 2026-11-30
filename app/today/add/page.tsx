import Records from "@/components/screens/Records";
import { loadRecords } from "@/lib/load";

export default async function AddMorePage() {
  return <Records data={await loadRecords()} />;
}
