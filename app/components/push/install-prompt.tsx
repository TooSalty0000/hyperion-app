"use client";

import { useState } from "react";
import { useIsInstalled } from "@/app/hooks/use-is-installed";

export function InstallPrompt() {
  const installed = useIsInstalled();
  const [dismissed, setDismissed] = useState(false);

  if (installed || dismissed) return null;

  // Only show on mobile-ish viewports
  const isMobile =
    typeof window !== "undefined" && window.innerWidth < 768;
  if (!isMobile) return null;

  return (
    <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 space-y-2">
      <div className="flex items-start justify-between">
        <h3 className="text-sm font-medium">Install Hyperion</h3>
        <button
          onClick={() => setDismissed(true)}
          className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] text-lg leading-none"
        >
          &times;
        </button>
      </div>
      <p className="text-xs text-[var(--color-text-muted)]">
        Add this app to your Home Screen for the best experience, including
        push notifications and offline access.
      </p>
      <p className="text-xs text-[var(--color-text-muted)]">
        <strong>iOS:</strong> Tap the Share button, then "Add to Home Screen".
        <br />
        <strong>Android:</strong> Tap the menu (three dots), then "Install app".
      </p>
    </div>
  );
}
