"use client";

import { clsx } from "clsx";
import { format, isPast, parseISO } from "date-fns";
import type { Todo } from "@/app/lib/types";
import { PRIORITY_COLORS, PRIORITY_BG, STATUS_LABELS } from "@/app/lib/constants";
import { useCompleteTodo, useDeleteTodo } from "@/app/hooks/use-todos";
import { useToast } from "@/app/components/ui/toast";

interface TodoItemProps {
  todo: Todo;
  onEdit: (id: string) => void;
}

export function TodoItem({ todo, onEdit }: TodoItemProps) {
  const completeMut = useCompleteTodo();
  const deleteMut = useDeleteTodo();
  const { toast } = useToast();

  const isCompleted = todo.status === "completed";
  const isCancelled = todo.status === "cancelled";
  const isDone = isCompleted || isCancelled;
  const overdue =
    !isDone && todo.due_at && isPast(parseISO(todo.due_at));

  function handleComplete() {
    completeMut.mutate(todo.id, {
      onSuccess: () => toast("Todo completed", "success"),
      onError: (e) => toast(e.message, "error"),
    });
  }

  function handleDelete() {
    deleteMut.mutate(todo.id, {
      onSuccess: () => toast("Todo deleted", "info"),
      onError: (e) => toast(e.message, "error"),
    });
  }

  return (
    <div
      className={clsx(
        "group flex items-start gap-3 rounded-xl border p-3 transition-colors",
        isDone
          ? "border-[var(--color-border)]/50 opacity-60"
          : "border-[var(--color-border)] hover:border-[var(--color-border)]/80 hover:bg-[var(--color-surface-hover)]",
        overdue && "border-red-500/30 bg-red-500/5"
      )}
    >
      {/* Complete checkbox */}
      <button
        onClick={handleComplete}
        disabled={isDone}
        className={clsx(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
          isDone
            ? "border-green-500 bg-green-500 text-white"
            : "border-[var(--color-text-muted)]/40 hover:border-blue-500"
        )}
      >
        {isDone && (
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 6l3 3 5-5" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={clsx(
              "text-sm font-medium",
              isDone && "line-through text-[var(--color-text-muted)]"
            )}
          >
            {todo.title}
          </span>
          <span
            className={clsx(
              "inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
              PRIORITY_BG[todo.priority_label],
              PRIORITY_COLORS[todo.priority_label]
            )}
          >
            {todo.priority_label}
          </span>
        </div>

        {todo.description && (
          <p className="mt-0.5 text-xs text-[var(--color-text-muted)] line-clamp-1">
            {todo.description}
          </p>
        )}

        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[10px] text-[var(--color-text-muted)]">
          {todo.due_at && (
            <span className={clsx(overdue && "text-red-400 font-medium")}>
              Due {format(parseISO(todo.due_at), "MMM d, h:mm a")}
            </span>
          )}
          {!isDone && todo.status !== "pending" && (
            <span className="rounded bg-white/5 px-1.5 py-0.5">
              {STATUS_LABELS[todo.status] ?? todo.status}
            </span>
          )}
          {todo.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-white/5 px-1.5 py-0.5"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="hidden group-hover:flex items-center gap-1 shrink-0">
        <button
          onClick={() => onEdit(todo.id)}
          className="rounded-md p-1.5 text-[var(--color-text-muted)] hover:bg-white/5 hover:text-[var(--color-text)]"
          title="Edit"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
            <path d="M11.013 1.427a1.75 1.75 0 012.474 0l1.086 1.086a1.75 1.75 0 010 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 01-.927-.928l.929-3.25a1.75 1.75 0 01.445-.758l8.61-8.61zm1.414 1.06a.25.25 0 00-.354 0L3.463 11.098a.25.25 0 00-.064.108l-.631 2.2 2.2-.631a.25.25 0 00.108-.064l8.61-8.61a.25.25 0 000-.354l-1.086-1.086-.173.173z" />
          </svg>
        </button>
        <button
          onClick={handleDelete}
          className="rounded-md p-1.5 text-[var(--color-text-muted)] hover:bg-red-500/10 hover:text-red-400"
          title="Delete"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
            <path d="M6.5 1.75a.25.25 0 01.25-.25h2.5a.25.25 0 01.25.25V3h-3V1.75zM11 3V1.75A1.75 1.75 0 009.25 0h-2.5A1.75 1.75 0 005 1.75V3H2.75a.75.75 0 000 1.5h.3l.815 8.15A1.5 1.5 0 005.357 14h5.285a1.5 1.5 0 001.493-1.35l.815-8.15h.3a.75.75 0 000-1.5H11z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
