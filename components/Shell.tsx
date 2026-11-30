import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/** Page frame in the design-canvas style, for screens that aren't on the canvas itself. */
export const ink = "#191323";
export const card: CSSProperties = {
  background: "#FFFDF8",
  border: `2.5px solid ${ink}`,
  borderRadius: 22,
  boxShadow: `5px 5px 0 ${ink}`,
  padding: 18,
  display: "flex",
  flexDirection: "column",
  gap: 10,
};
export const eyebrow: CSSProperties = {
  fontSize: 12,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: "#4A4159",
  margin: 0,
};
export const body: CSSProperties = { fontSize: 15, lineHeight: 1.5, color: "#4A4159", margin: 0 };
export const button: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: 54,
  border: `2.5px solid ${ink}`,
  borderRadius: 14,
  background: "#8B5CF6",
  color: "#FFFDF8",
  boxShadow: `3px 3px 0 ${ink}`,
  fontWeight: 700,
  fontSize: 16,
  textDecoration: "none",
  cursor: "pointer",
  fontFamily: "inherit",
};

export function Shell({ title, back, children }: { title: string; back: string; children: ReactNode }) {
  return (
    <div
      className="ds-root"
      style={{
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#FBF2E4",
        backgroundImage: "radial-gradient(rgba(25,19,35,0.08) 1.3px, transparent 1.3px)",
        backgroundSize: "26px 26px",
        fontFamily: "'Space Grotesk',system-ui,sans-serif",
        color: ink,
      }}
    >
      <header style={{ height: 64, flexShrink: 0, display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }} className="no-print">
        <Link
          href={back}
          aria-label="Back"
          style={{ width: 44, height: 44, border: `2.5px solid ${ink}`, borderRadius: 14, background: "#FFFDF8", boxShadow: `3px 3px 0 ${ink}`, display: "grid", placeItems: "center" }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5 L8 12 L15 19" />
          </svg>
        </Link>
        <div style={{ flex: 1, textAlign: "center", fontFamily: "'Bricolage Grotesque',sans-serif", fontWeight: 800, fontSize: 17 }}>{title}</div>
        <Link
          href="/safety"
          aria-label="Help now"
          style={{ width: 44, height: 44, border: `2.5px solid ${ink}`, borderRadius: 14, background: "#FF6B5E", boxShadow: `3px 3px 0 ${ink}`, display: "grid", placeItems: "center" }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2.4" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="3.6" />
            <path d="M5.6 5.6 L9.4 9.4 M14.6 14.6 L18.4 18.4 M18.4 5.6 L14.6 9.4 M9.4 14.6 L5.6 18.4" />
          </svg>
        </Link>
      </header>
      <main style={{ flex: 1, overflowY: "auto", padding: "8px 20px 32px", display: "flex", flexDirection: "column", gap: 16 }}>{children}</main>
    </div>
  );
}

export function Pill({ children, bg }: { children: ReactNode; bg: string }) {
  return (
    <span
      style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 700, padding: "4px 11px", border: `2px solid ${ink}`, borderRadius: 999, background: bg, boxShadow: `2px 2px 0 ${ink}`, transform: "rotate(-1.5deg)" }}
    >
      {children}
    </span>
  );
}
