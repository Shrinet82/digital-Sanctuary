"use client";
import Link from "next/link";
import { Component, type CSSProperties } from "react";
import { routeFor } from "./routes";
import { saveEntry } from "@/app/actions";
import { localDay } from "@/lib/days";

/**
 * Base class for the design canvas's logic. Screens are written as
 * `class Component extends DCLogic { renderVals() {...} }` plus a `template(v)`
 * that renders the markup from the values `renderVals()` returns.
 */
export class DCLogic extends Component<any, any> {
  static template: (v: any, self: any) => any;
  /** Toolkit slug: a screen that sets `saved: true` is persisted as one entry under this kind. */
  static kind?: string;
  private entryId?: number;
  renderVals(): any {
    return {};
  }
  render() {
    return (this.constructor as typeof DCLogic).template(this.renderVals(), this);
  }
  setState(patch: any, cb?: () => void) {
    super.setState(patch, cb);
    const kind = (this.constructor as typeof DCLogic).kind;
    if (kind && patch && typeof patch === "object" && patch.saved === true) {
      this.persist(kind, { ...this.state, ...patch });
    }
  }
  /** Saves (or updates, on a second save) this screen's result for today. */
  persist(kind: string, snapshot: Record<string, unknown>) {
    const data = JSON.parse(JSON.stringify(snapshot, (_k, v) => (typeof v === "function" ? undefined : v)));
    delete data.saved;
    saveEntry({ id: this.entryId, kind, day: localDay(), data })
      .then((r) => {
        if (r.ok) this.entryId = r.id;
        else if (r.error === "auth") notice("That worked for right now. To keep it, make a free account.", "/signup", "Make an account");
      })
      .catch(() => {});
  }
}

/** Parses an inline CSS string into a React style object. */
export function S(css: string | undefined | null): CSSProperties {
  const out: Record<string, string> = {};
  if (!css) return out;
  let cur = "";
  let depth = 0;
  const parts: string[] = [];
  for (const ch of css) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === ";" && depth === 0) {
      parts.push(cur);
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) parts.push(cur);
  for (const d of parts) {
    const i = d.indexOf(":");
    if (i < 0) continue;
    let k = d.slice(0, i).trim();
    const val = d.slice(i + 1).trim();
    if (!k) continue;
    if (!k.startsWith("--")) {
      k = k.replace(/^-ms-/, "ms-").replace(/^-/, "").replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      if (/^(webkit|moz|ms|o)[A-Z]/.test(k)) k = k[0].toUpperCase() + k.slice(1);
    }
    out[k] = val;
  }
  return out as CSSProperties;
}

/** Anchor that understands design-canvas file links ("Ledger.dc.html") and uses client navigation for app routes. */
export function A({ href, children, ...rest }: any) {
  const to = typeof href === "string" ? routeFor(href) : href;
  if (typeof to === "string" && to.startsWith("/")) {
    return (
      <Link href={to} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={to} {...rest}>
      {children}
    </a>
  );
}

/** A small, dismissable note at the bottom of the screen. Plain DOM so any screen can call it. */
export function notice(text: string, href?: string, linkText?: string) {
  if (typeof document === "undefined") return;
  document.getElementById("ds-notice")?.remove();
  const el = document.createElement("div");
  el.id = "ds-notice";
  el.setAttribute("role", "status");
  el.style.cssText =
    "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:50;width:min(92vw,420px);box-sizing:border-box;" +
    "display:flex;align-items:center;gap:10px;padding:12px 14px;background:#FFFDF8;border:2.5px solid #191323;border-radius:16px;" +
    "box-shadow:4px 4px 0 #191323;font:500 14px/1.4 'Space Grotesk',system-ui,sans-serif;color:#191323";
  const p = document.createElement("span");
  p.style.flex = "1";
  p.textContent = text;
  el.appendChild(p);
  if (href && linkText) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = linkText;
    a.style.cssText = "font-weight:700;color:#6D3FE0;white-space:nowrap";
    el.appendChild(a);
  }
  const x = document.createElement("button");
  x.type = "button";
  x.setAttribute("aria-label", "Dismiss");
  x.textContent = "×";
  x.style.cssText = "border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:#191323;padding:0 4px";
  x.onclick = () => el.remove();
  el.appendChild(x);
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 9000);
}
