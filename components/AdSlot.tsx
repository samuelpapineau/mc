"use client";
import { useEffect } from "react";
import { adSlots } from "@/config/ads";
import { ids } from "@/config/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

// Usage: <AdSlot name="top" />. Slots are configured in config/ads.ts.
export default function AdSlot({ name }: { name: string }) {
  const cfg = adSlots[name];
  const live = Boolean(cfg?.enabled && ids.adsense);

  useEffect(() => {
    if (!live) return;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }, [live]);

  if (!cfg?.enabled) return null;
  if (!live) {
    // Placeholder so you can see placement while developing.
    return process.env.NODE_ENV === "development" ? <div className="ad ad--dev">Ad slot: {name}</div> : null;
  }
  return (
    <aside className="ad" aria-label="Advertisement">
      <span className="ad__label">Advertisement</span>
      <ins className="adsbygoogle" style={{ display: "block" }}
        data-ad-client={ids.adsense} data-ad-slot={cfg.slot}
        data-ad-format={cfg.format} data-full-width-responsive="true" />
    </aside>
  );
}
