"use client";

import { useSyncExternalStore } from "react";

/**
 * The browser's own "install this app" offer (Chrome, Edge and Samsung
 * Internet on Android and desktop). Safari has none: iPhone users add LORE
 * from the Share menu, which the Get the app page explains.
 */
interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferred: InstallPromptEvent | null = null;
let installed = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());
let captured = false;

export function captureInstallPrompt() {
  if (captured || typeof window === "undefined") return;
  captured = true;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e as InstallPromptEvent;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    installed = true;
    notify();
  });
}

type State = "available" | "installed" | "unavailable";
function state(): State {
  return installed ? "installed" : deferred ? "available" : "unavailable";
}

export function useInstallPrompt(): { state: State; install: () => Promise<boolean> } {
  const s = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    state,
    () => "unavailable" as State,
  );
  return {
    state: s,
    install: async () => {
      if (!deferred) return false;
      const e = deferred;
      await e.prompt();
      const { outcome } = await e.userChoice;
      deferred = null;
      if (outcome === "accepted") installed = true;
      notify();
      return outcome === "accepted";
    },
  };
}
