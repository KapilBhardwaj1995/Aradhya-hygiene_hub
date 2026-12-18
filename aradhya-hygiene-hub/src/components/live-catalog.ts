"use client";
import { useEffect, useState } from "react";
import type { PublicData } from "@/lib/types";
export function announceCatalogChange() {
  try { localStorage.setItem("aradhya-catalog-updated", String(Date.now())); } catch {}
  if (typeof BroadcastChannel !== "undefined") { const channel = new BroadcastChannel("aradhya-catalog"); channel.postMessage("updated"); channel.close(); }
}
export function useLiveCatalog(initial: PublicData) {
  const [data, setData] = useState(initial);
  useEffect(() => { setData(initial); }, [initial]);
  useEffect(() => {
    let closed = false, pending = false;
    const controller = new AbortController();
    async function refresh() {
      if (closed || pending || document.visibilityState === "hidden") return;
      pending = true;
      try { const response = await fetch("/api/catalog", { cache: "no-store", signal: controller.signal }); if (response.ok) { const next: PublicData = await response.json(); if (!closed) setData(next); } } catch {} finally { pending = false; }
    }
    const timer = setInterval(refresh, 10_000);
    const storage = (event: StorageEvent) => { if (event.key === "aradhya-catalog-updated") refresh(); };
    const channel = typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel("aradhya-catalog");
    if (channel) channel.onmessage = refresh;
    window.addEventListener("focus", refresh); window.addEventListener("storage", storage); document.addEventListener("visibilitychange", refresh);
    return () => { closed = true; controller.abort(); clearInterval(timer); channel?.close(); window.removeEventListener("focus", refresh); window.removeEventListener("storage", storage); document.removeEventListener("visibilitychange", refresh); };
  }, []);
  return data;
}
export function useMarketClock() { const [now, setNow] = useState(() => Date.now()); useEffect(() => { const timer = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer); }, []); return now; }
