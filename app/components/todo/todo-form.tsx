"use client";

import { useState, FormEvent, useEffect } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Modal } from "@/app/components/ui/modal";
import { useToast } from "@/app/components/ui/toast";
import { useCreateTodo, useUpdateTodo } from "@/app/hooks/use-todos";
import { api } from "@/app/lib/api";
import type { Todo } from "@/app/lib/types";

interface TodoFormProps {
  open: boolean;
  onClose: () => void;
  editId?: string | null;
}

export function TodoForm({ open, onClose, editId }: TodoFormProps) {
  const createMut = useCreateTodo();
  const updateMut = useUpdateTodo();
  const { toast } = useToast();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueAt, setDueAt] = useState("");
  const [tags, setTags] = useState("");

  // Load existing todo when editing
  useEffect(() => {
    if (!open) return;
    if (editId) {
      api.get<Todo>(`/api/todos/${editId}`).then((todo) => {
        setTitle(todo.title);
        setDescription(todo.description ?? "");
        setPriority(todo.priority_label);
        setDueAt(todo.due_at ? todo.due_at.slice(0, 16) : "");
        setTags(todo.tags.join(", "));
      });
    } else {
      setTitle("");
      setDescription("");
      setPriority("medium");
      setDueAt("");
      setTags("");
    }
  }, [open, editId]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const tagList = tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (editId) {
      updateMut.mutate(
        {
          id: editId,
          title,
          description: description || undefined,
          priority,
          due_at: dueAt ? new Date(dueAt).toISOString() : undefined,
          tags: tagList,
          clear_due: !dueAt,
        },
        {
          onSuccess: () => {
            toast("Todo updated", "success");
            onClose();
          },
          onError: (err) => toast(err.message, "error"),
        }
      );
    } else {
      createMut.mutate(
        {
          title,
          description: description || undefined,
          priority,
          due_at: dueAt ? new Date(dueAt).toISOString() : undefined,
          tags: tagList,
        },
        {
          onSuccess: () => {
            toast("Todo created", "success");
            onClose();
          },
          onError: (err) => toast(err.message, "error"),
        }
      );
    }
  }

  const isSubmitting = createMut.isPending || updateMut.isPending;

  return (
    <Modal open={open} onClose={onClose} title={editId ? "Edit Todo" : "New Todo"}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          required
          autoFocus
        />
        <Input
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional details..."
        />

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-[var(--color-text-muted)]">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <Input
            label="Due"
            type="datetime-local"
            value={dueAt}
            onChange={(e) => setDueAt(e.target.value)}
          />
        </div>

        <Input
          label="Tags"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="work, personal, ..."
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={!title || isSubmitting}>
            {isSubmitting
              ? "Saving..."
              : editId
                ? "Update"
                : "Create"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
