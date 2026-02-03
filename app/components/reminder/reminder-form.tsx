"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Modal } from "@/app/components/ui/modal";
import { useCreateReminder } from "@/app/hooks/use-reminders";

interface ReminderFormProps {
  open: boolean;
  onClose: () => void;
  todoId?: string;
  defaultMessage?: string;
}

export function ReminderForm({ open, onClose, todoId, defaultMessage }: ReminderFormProps) {
  const [message, setMessage] = useState(defaultMessage || "");
  const [dateTime, setDateTime] = useState("");
  const [error, setError] = useState("");
  const createReminder = useCreateReminder();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!message.trim()) {
      setError("Message is required");
      return;
    }
    if (!dateTime) {
      setError("Date & time is required");
      return;
    }

    const fireAt = new Date(dateTime).toISOString();

    createReminder.mutate(
      { message: message.trim(), fire_at: fireAt, todo_id: todoId },
      {
        onSuccess: () => {
          setMessage("");
          setDateTime("");
          onClose();
        },
        onError: (err) => setError(err instanceof Error ? err.message : "Failed to create reminder"),
      }
    );
  }

  return (
    <Modal open={open} onClose={onClose} title="New Reminder">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What to remind you about"
          autoFocus
        />
        <Input
          label="When"
          type="datetime-local"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
        />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <div className="flex gap-2 justify-end">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={createReminder.isPending}>
            {createReminder.isPending ? "Creating..." : "Set Reminder"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
