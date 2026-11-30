import Today from "@/components/screens/Main";
import { loadToday } from "@/lib/load";

export default async function TodayPage({ searchParams }: { searchParams: { urgent?: string } }) {
  const data = await loadToday();
  return <Today data={data} openUrgent={searchParams.urgent === "1"} />;
}
