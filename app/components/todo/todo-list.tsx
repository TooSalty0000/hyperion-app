"use client";

import { useTodos, useTodoSummary } from "@/app/hooks/use-todos";
import { useUIStore } from "@/app/store/ui-store";
import { useWebSocket } from "@/app/hooks/use-websocket";
import { TodoItem } from "./todo-item";
import { TodoFilters } from "./todo-filters";
import { TodoForm } from "./todo-form";
import { Button } from "@/app/components/ui/button";

export function TodoList() {
  const { data: todos, isLoading, error } = useTodos();
  const { data: summary } = useTodoSummary();
  const { showForm, editingTodoId, openForm, closeForm } = useUIStore();

  // Real-time sync
  useWebSocket(true);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Todos</h1>
          {summary && (
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
              {summary.total} total
              {summary.overdue_count > 0 && (
                <span className="text-red-400 ml-2">
                  {summary.overdue_count} overdue
                </span>
              )}
              {summary.due_today_count > 0 && (
                <span className="text-yellow-400 ml-2">
                  {summary.due_today_count} due today
                </span>
              )}
            </p>
          )}
        </div>
        <Button size="sm" onClick={() => openForm()}>
          + New
        </Button>
      </div>

      {/* Filters */}
      <TodoFilters />

      {/* List */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-400">
          Failed to load todos: {error.message}
        </div>
      )}

      {todos && todos.length === 0 && (
        <div className="text-center py-12 text-[var(--color-text-muted)] text-sm">
          No todos match your filters.
          <br />
          <button
            onClick={() => openForm()}
            className="text-blue-400 hover:underline mt-1 inline-block"
          >
            Create one
          </button>
        </div>
      )}

      {todos && todos.length > 0 && (
        <div className="space-y-2">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onEdit={(id) => openForm(id)}
            />
          ))}
        </div>
      )}

      {/* Create/Edit form modal */}
      <TodoForm
        open={showForm}
        onClose={closeForm}
        editId={editingTodoId}
      />
    </div>
  );
}
