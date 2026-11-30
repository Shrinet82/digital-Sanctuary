"use client";
import { button } from "@/components/Shell";

export function PrintButton() {
  return (
    <button type="button" className="no-print" onClick={() => window.print()} style={{ ...button, width: "100%" }}>
      Print or save as PDF
    </button>
  );
}
