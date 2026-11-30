import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SessionCatcher } from "@/components/SessionCatcher";
import Landing from "@/components/screens/Landing";

export default async function Home() {
  const { data } = await createClient().auth.getUser();
  if (data.user) redirect("/today");
  return (
    <>
      <SessionCatcher />
      <Landing />
    </>
  );
}
