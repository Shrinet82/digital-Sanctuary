import { redirect } from "next/navigation";
import PasscodeLock from "@/components/screens/PasscodeLock";
import { isLocked } from "@/lib/load";

export default async function PasscodePage() {
  if (!(await isLocked())) redirect("/you");
  return <PasscodeLock what="Digital Sanctuary" />;
}
