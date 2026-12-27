"use client";

import { useEffect } from "react";
import { warmServiceWorker } from "@/lib/offline";
import { captureInstallPrompt } from "@/lib/install";

/**
 * Starts the service worker that makes LORE installable and lets saved
 * stories play offline, and listens for the browser's "install this app"
 * offer so the Get the app page can use it. Renders nothing.
 */
export function AppRuntime() {
  useEffect(() => {
    captureInstallPrompt();
    // Not in development (it would cache work in progress), nor in a static preview.
    if (process.env.NODE_ENV !== "production" && !process.env.NEXT_PUBLIC_SW_DEV) return;
    if (!("serviceWorker" in navigator) || window.__LORE_ROOT) return;
    let cancelled = false;
    const start = async () => {
      try {
        await navigator.serviceWorker.register("/sw.js", { scope: "/" });
        await navigator.serviceWorker.ready;
        if (cancelled) return;
        if (navigator.serviceWorker.controller) warmServiceWorker();
        else navigator.serviceWorker.addEventListener("controllerchange", () => warmServiceWorker(), { once: true });
      } catch {}
    };
    // Don't compete with the page for the network while it loads.
    if (document.readyState === "complete") void start();
    else window.addEventListener("load", () => void start(), { once: true });
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
