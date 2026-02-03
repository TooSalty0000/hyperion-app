// Derive API URL from current hostname so it works on any device (iPhone, laptop, etc.)
// UI runs on :6361, API runs on :6360 — same host, different port.
export const API_URL =
  typeof window !== "undefined"
    ? `${window.location.protocol}//${window.location.hostname}:6360`
    : (process.env.NEXT_PUBLIC_API_URL || "http://localhost:6360");

export const WS_URL = API_URL.replace(/^http/, "ws");

export const TODO_STATUS = {
  pending: "pending",
  in_progress: "in_progress",
  completed: "completed",
  cancelled: "cancelled",
  deferred: "deferred",
} as const;

export const TODO_PRIORITY = {
  low: "low",
  medium: "medium",
  high: "high",
  critical: "critical",
} as const;

export const PRIORITY_COLORS: Record<string, string> = {
  low: "text-blue-400",
  medium: "text-yellow-400",
  high: "text-orange-400",
  critical: "text-red-400",
};

export const PRIORITY_BG: Record<string, string> = {
  low: "bg-blue-400/10 border-blue-400/20",
  medium: "bg-yellow-400/10 border-yellow-400/20",
  high: "bg-orange-400/10 border-orange-400/20",
  critical: "bg-red-400/10 border-red-400/20",
};

export const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
  deferred: "Deferred",
};
