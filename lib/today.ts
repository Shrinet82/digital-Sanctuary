import { cookies } from "next/headers";
import { dayInTz } from "@/lib/days";

/** The user's local "today", from the tz cookie the browser sets (see TzCookie). */
export function userToday(): string {
  return dayInTz(cookies().get("tz")?.value);
}
