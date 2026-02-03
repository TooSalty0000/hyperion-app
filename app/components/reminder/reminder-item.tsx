"use client";

import { formatDistanceToNow, format, isPast } from "date-fns";
import { Button } from "@/app/components/ui/button";
import { useSnoozeReminder, useDismissReminder } from "@/app/hooks/use-reminders";
import type { Reminder } from "@/app/lib/types";

interface ReminderItemProps {
  reminder: Reminder;
}

export function ReminderItem({ reminder }: ReminderItemProps) {
  const snooze = useSnoozeReminder();
  const dismiss = useDismissReminder();

  const fireAt = new Date(reminder.fire_at);
  const isFired = reminder.status === "fired";
  const isDone = isFired || reminder.status === "dismissed";
  const isOverdue = isPast(fireAt) && !isDone;

  return (
    <div
      className={`flex items-start gap-3 rounded-lg border p-3 ${
        isFired
          ? "border-green-500/20 bg-green-500/5"
          : isOverdue
          ? "border-red-500/20 bg-red-500/5"
          : "border-[var(--color-border)] bg-[var(--color-surface)]"
      }`}
    >
      {/* Icon */}
      <div className={`mt-0.5 text-lg ${isFired ? "opacity-50" : ""}`}>
        {isFired ? "✓" : isOverdue ? "⏰" : "🔔"}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm ${isFired ? "line-through opacity-50" : ""}`}>
          {reminder.message}
        </p>
        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
          {isFired
            ? `Fired ${formatDistanceToNow(fireAt, { addSuffix: true })}`
            : isPast(fireAt)
            ? `Overdue — was ${formatDistanceToNow(fireAt, { addSuffix: true })}`
            : `${format(fireAt, "MMM d, h:mm a")} — ${formatDistanceToNow(fireAt, { addSuffix: true })}`}
        </p>
        {reminder.snooze_count > 0 && (
          <p className="text-xs text-yellow-400 mt-0.5">
            Snoozed {reminder.snooze_count}x
          </p>
        )}
      </div>

      {/* Actions */}
      {!isFired && (
        <div className="flex gap-1 shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => snooze.mutate({ id: reminder.id, minutes: 15 })}
            disabled={snooze.isPending}
          >
            +15m
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => dismiss.mutate(reminder.id)}
            disabled={dismiss.isPending}
          >
            ✕
          </Button>
        </div>
      )}
    </div>
  );
}
