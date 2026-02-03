export interface Todo {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: string;
  priority: number;
  priority_label: string;
  tags: string[];
  project_id: string | null;
  parent_id: string | null;
  due_at: string | null;
  scheduled_at: string | null;
  estimated_duration_minutes: number | null;
  calendar_event_id: string | null;
  reschedule_count: number;
  version: number;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
  is_overdue: boolean;
}

export interface TodoCreate {
  title: string;
  description?: string;
  priority?: string;
  tags?: string[];
  project_id?: string;
  parent_id?: string;
  due_at?: string;
  scheduled_at?: string;
  estimated_duration_minutes?: number;
}

export interface TodoUpdate {
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  tags?: string[];
  project_id?: string;
  due_at?: string;
  scheduled_at?: string;
  estimated_duration_minutes?: number;
  clear_due?: boolean;
  clear_scheduled?: boolean;
}

export interface TodoSummary {
  total: number;
  by_status: Record<string, number>;
  overdue_count: number;
  due_today_count: number;
}

export interface Reminder {
  id: string;
  user_id: string;
  todo_id: string | null;
  message: string;
  fire_at: string;
  status: string;
  snooze_count: number;
  created_at: string;
  fired_at: string | null;
}

export interface ReminderCreate {
  message: string;
  fire_at: string;
  todo_id?: string;
}

export interface AuthStatus {
  authenticated: boolean;
  user_id: string;
}

export interface TodoEvent {
  type: string;
  todo_id: string;
  data?: Todo;
}
