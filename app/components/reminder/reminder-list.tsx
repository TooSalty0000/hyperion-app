"use client";

import { useState } from "react";
import { useReminders } from "@/app/hooks/use-reminders";
import { ReminderItem } from "./reminder-item";
import { ReminderForm } from "./reminder-form";
import { Button } from "@/app/components/ui/button";

export function ReminderList() {
  const { data: reminders, isLoading, error } = useReminders();
  const [showForm, setShowForm] = useState(false);

  // Split into active vs fired
  const active = reminders?.filter((r) => r.status !== "fired" && r.status !== "dismissed") ?? [];
  const fired = reminders?.filter((r) => r.status === "fired") ?? [];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Reminders</h2>
          {reminders && (
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
              {active.length} active
              {fired.length > 0 && (
                <span className="opacity-50 ml-2">
                  {fired.length} fired
                </span>
              )}
            </p>
          )}
        </div>
        <Button size="sm" onClick={() => setShowForm(true)}>
          + Reminder
        </Button>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-400">
          Failed to load reminders: {error.message}
        </div>
      )}

      {/* Empty state */}
      {reminders && reminders.length === 0 && (
        <div className="text-center py-8 text-[var(--color-text-muted)] text-sm">
          No reminders set.
          <br />
          <button
            onClick={() => setShowForm(true)}
            className="text-blue-400 hover:underline mt-1 inline-block"
          >
            Create one
          </button>
        </div>
      )}

      {/* Active reminders */}
      {active.length > 0 && (
        <div className="space-y-2">
          {active.map((reminder) => (
            <ReminderItem key={reminder.id} reminder={reminder} />
          ))}
        </div>
      )}

      {/* Fired reminders (collapsed) */}
      {fired.length > 0 && (
        <details className="group">
          <summary className="text-xs text-[var(--color-text-muted)] cursor-pointer hover:text-[var(--color-text)] select-none">
            {fired.length} completed reminder{fired.length !== 1 ? "s" : ""}
          </summary>
          <div className="space-y-2 mt-2">
            {fired.map((reminder) => (
              <ReminderItem key={reminder.id} reminder={reminder} />
            ))}
          </div>
        </details>
      )}

      {/* Create form modal */}
      <ReminderForm open={showForm} onClose={() => setShowForm(false)} />
    </div>
  );
}
