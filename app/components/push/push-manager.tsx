"use client";

import { usePush } from "@/app/hooks/use-push";
import { useIsInstalled } from "@/app/hooks/use-is-installed";
import { Button } from "@/app/components/ui/button";

export function PushManager() {
  const { supported, subscribed, loading, subscribe, unsubscribe } = usePush();
  const installed = useIsInstalled();

  if (!supported || subscribed === null) return null;

  return (
    <div className="rounded-xl border border-[var(--color-border)] p-4 space-y-2">
      <h3 className="text-sm font-medium">Push Notifications</h3>
      <p className="text-xs text-[var(--color-text-muted)]">
        {subscribed
          ? "You'll receive push notifications for reminders and overdue tasks."
          : "Enable push notifications to get alerts for reminders and due tasks."}
      </p>
      {!installed && (
        <p className="text-xs text-yellow-400">
          On iOS, install this app to your Home Screen first for push notifications to work.
        </p>
      )}
      {subscribed ? (
        <Button variant="secondary" size="sm" onClick={unsubscribe} disabled={loading}>
          Disable Notifications
        </Button>
      ) : (
        <Button size="sm" onClick={subscribe} disabled={loading}>
          {loading ? "Enabling..." : "Enable Notifications"}
        </Button>
      )}
    </div>
  );
}
