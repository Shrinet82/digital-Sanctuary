import VaultConsent from "@/components/screens/VaultConsent";
import PasscodeLock from "@/components/screens/PasscodeLock";
import { isLocked, loadVault } from "@/lib/load";

export default async function VaultPage() {
  if (await isLocked()) return <PasscodeLock what="The Vault" />;
  return <VaultConsent data={await loadVault()} />;
}
