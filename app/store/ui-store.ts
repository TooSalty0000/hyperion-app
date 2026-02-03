import { create } from "zustand";

interface UIState {
  /** Currently selected todo ID (for detail panel) */
  selectedTodoId: string | null;
  selectTodo: (id: string | null) => void;

  /** Create/edit form visibility */
  showForm: boolean;
  editingTodoId: string | null;
  openForm: (editId?: string) => void;
  closeForm: () => void;

  /** Active filter state */
  statusFilter: string | null;
  priorityFilter: string | null;
  projectFilter: string | null;
  tagFilter: string | null;
  sortBy: string;
  setFilter: (key: string, value: string | null) => void;
  setSortBy: (sort: string) => void;
  clearFilters: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  selectedTodoId: null,
  selectTodo: (id) => set({ selectedTodoId: id }),

  showForm: false,
  editingTodoId: null,
  openForm: (editId) =>
    set({ showForm: true, editingTodoId: editId ?? null }),
  closeForm: () => set({ showForm: false, editingTodoId: null }),

  statusFilter: null,
  priorityFilter: null,
  projectFilter: null,
  tagFilter: null,
  sortBy: "priority",

  setFilter: (key, value) =>
    set((state) => ({ ...state, [key + "Filter"]: value })),
  setSortBy: (sort) => set({ sortBy: sort }),
  clearFilters: () =>
    set({
      statusFilter: null,
      priorityFilter: null,
      projectFilter: null,
      tagFilter: null,
    }),
}));
