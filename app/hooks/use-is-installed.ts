"use client";

import { useState, useEffect } from "react";

/** Detect if the app is running as an installed PWA (standalone mode). */
export function useIsInstalled(): boolean {
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(display-mode: standalone)");
    setInstalled(
      mq.matches ||
        (navigator as unknown as { standalone?: boolean }).standalone === true
    );

    const handler = (e: MediaQueryListEvent) => setInstalled(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return installed;
}
