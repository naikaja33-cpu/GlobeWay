"use client";

import { useSyncExternalStore } from "react";

const storageEvent = "globeway:local-storage";

const subscribe = (callback: () => void) => {
  window.addEventListener(storageEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(storageEvent, callback);
    window.removeEventListener("storage", callback);
  };
};

export const useDemoStorage = (key: string, fallback: string) =>
  useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(key) ?? fallback,
    () => fallback,
  );

export const writeDemoStorage = (key: string, value: string) => {
  window.localStorage.setItem(key, value);
  window.dispatchEvent(new Event(storageEvent));
};
