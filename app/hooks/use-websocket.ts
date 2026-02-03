"use client";

import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/app/lib/api";
import { TodoWebSocket } from "@/app/lib/websocket";

/**
 * Connects to the todo WebSocket and invalidates queries on changes.
 * Only connects when authenticated.
 */
export function useWebSocket(enabled: boolean) {
  const qc = useQueryClient();
  const wsRef = useRef<TodoWebSocket | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const token = api.getToken();
    if (!token) return;

    const ws = new TodoWebSocket(token);
    wsRef.current = ws;

    const unsub = ws.onMessage(() => {
      // Any todo event → invalidate lists and summary
      qc.invalidateQueries({ queryKey: ["todos"] });
      qc.invalidateQueries({ queryKey: ["todo-summary"] });
    });

    ws.connect();

    return () => {
      unsub();
      ws.disconnect();
      wsRef.current = null;
    };
  }, [enabled, qc]);
}
