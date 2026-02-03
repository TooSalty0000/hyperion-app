"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { api } from "@/app/lib/api";
import type { Todo, TodoCreate, TodoUpdate, TodoSummary } from "@/app/lib/types";
import { useUIStore } from "@/app/store/ui-store";

export function useTodos() {
  const { statusFilter, priorityFilter, projectFilter, tagFilter, sortBy } =
    useUIStore();

  const params = new URLSearchParams();
  if (statusFilter) params.set("status", statusFilter);
  if (priorityFilter) params.set("priority", priorityFilter);
  if (projectFilter) params.set("project", projectFilter);
  if (tagFilter) params.set("tag", tagFilter);
  params.set("sort_by", sortBy);

  const qs = params.toString();

  return useQuery<Todo[]>({
    queryKey: ["todos", qs],
    queryFn: () => api.get<Todo[]>(`/api/todos?${qs}`),
  });
}

export function useTodoSummary() {
  return useQuery<TodoSummary>({
    queryKey: ["todo-summary"],
    queryFn: () => api.get<TodoSummary>("/api/todos/summary"),
  });
}

export function useCreateTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: TodoCreate) =>
      api.post<Todo>("/api/todos", body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["todos"] });
      qc.invalidateQueries({ queryKey: ["todo-summary"] });
    },
  });
}

export function useUpdateTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }: TodoUpdate & { id: string }) =>
      api.patch<Todo>(`/api/todos/${id}`, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["todos"] });
      qc.invalidateQueries({ queryKey: ["todo-summary"] });
    },
  });
}

export function useCompleteTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      api.post<Todo>(`/api/todos/${id}/complete`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["todos"] });
      qc.invalidateQueries({ queryKey: ["todo-summary"] });
    },
  });
}

export function useDeleteTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(`/api/todos/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["todos"] });
      qc.invalidateQueries({ queryKey: ["todo-summary"] });
    },
  });
}
