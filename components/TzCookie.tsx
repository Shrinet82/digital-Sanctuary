"use client";
import { useEffect } from "react";

/** Remembers the browser's timezone so server pages can compute the user's local "today". */
export function TzCookie() {
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && !document.cookie.includes(`tz=${encodeURIComponent(tz)}`)) {
        document.cookie = `tz=${encodeURIComponent(tz)}; path=/; max-age=31536000; samesite=lax`;
      }
    } catch {
      /* no-op: server falls back to Asia/Kolkata */
    }
  }, []);
  return null;
}
