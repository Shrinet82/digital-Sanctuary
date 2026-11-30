import Ledger from "@/components/screens/Ledger";
import PasscodeLock from "@/components/screens/PasscodeLock";
import { isLocked, loadYear } from "@/lib/load";

export default async function LedgerPage() {
  if (await isLocked()) return <PasscodeLock what="The Ledger" />;
  return <Ledger data={await loadYear()} />;
}
