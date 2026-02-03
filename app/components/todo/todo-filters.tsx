"use client";

import { clsx } from "clsx";
import { useUIStore } from "@/app/store/ui-store";
import { Button } from "@/app/components/ui/button";

const statuses = ["pending", "in_progress", "completed", "cancelled", "deferred"];
const priorities = ["low", "medium", "high", "critical"];
const sorts = [
  { value: "priority", label: "Priority" },
  { value: "due", label: "Due date" },
  { value: "created", label: "Newest" },
];

export function TodoFilters() {
  const {
    statusFilter,
    priorityFilter,
    sortBy,
    setFilter,
    setSortBy,
    clearFilters,
  } = useUIStore();

  const hasFilters = statusFilter || priorityFilter;

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      {/* Status chips */}
      <div className="flex items-center gap-1">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter("status", statusFilter === s ? null : s)}
            className={clsx(
              "rounded-full px-2.5 py-1 border transition-colors capitalize",
              statusFilter === s
                ? "bg-blue-600/20 border-blue-500/40 text-blue-400"
                : "bg-transparent border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-text-muted)]/40"
            )}
          >
            {s.replace("_", " ")}
          </button>
        ))}
      </div>

      <span className="text-[var(--color-border)]">|</span>

      {/* Priority chips */}
      <div className="flex items-center gap-1">
        {priorities.map((p) => (
          <button
            key={p}
            onClick={() =>
              setFilter("priority", priorityFilter === p ? null : p)
            }
            className={clsx(
              "rounded-full px-2.5 py-1 border transition-colors capitalize",
              priorityFilter === p
                ? "bg-blue-600/20 border-blue-500/40 text-blue-400"
                : "bg-transparent border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-text-muted)]/40"
            )}
          >
            {p}
          </button>
        ))}
      </div>

      <span className="text-[var(--color-border)]">|</span>

      {/* Sort */}
      <div className="flex items-center gap-1">
        {sorts.map((s) => (
          <button
            key={s.value}
            onClick={() => setSortBy(s.value)}
            className={clsx(
              "rounded-full px-2.5 py-1 border transition-colors",
              sortBy === s.value
                ? "bg-white/10 border-white/20 text-[var(--color-text)]"
                : "bg-transparent border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-text-muted)]/40"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          Clear
        </Button>
      )}
    </div>
  );
}
