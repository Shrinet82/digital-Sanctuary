import { describe, expect, it } from "vitest";
import { routeFor, TOOL_SCREENS } from "@/components/screens/routes";

describe("routeFor", () => {
  it("maps core screens", () => {
    expect(routeFor("Main.dc.html")).toBe("/today");
    expect(routeFor("Ledger.dc.html")).toBe("/ledger");
    expect(routeFor("Records.dc.html")).toBe("/today/add");
  });
  it("maps toolkit screens under /toolkit", () => {
    expect(routeFor("GroundSettle.dc.html")).toBe("/toolkit/ground-and-settle");
    expect(routeFor("WsThought.dc.html")).toBe("/toolkit/thought-record");
  });
  it("understands laptop variants and leaves other links alone", () => {
    expect(routeFor("DeskLedger.dc.html")).toBe("/ledger");
    expect(routeFor("#")).toBe("#");
    expect(routeFor("https://example.com")).toBe("https://example.com");
    expect(routeFor("Unknown.dc.html")).toBe("Unknown.dc.html");
  });
  it("gives every toolkit screen a unique slug", () => {
    const slugs = Object.values(TOOL_SCREENS);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
