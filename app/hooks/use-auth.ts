"use client";

import { useState, useEffect, useCallback } from "react";
import { api } from "@/app/lib/api";
import type { AuthStatus } from "@/app/lib/types";

export function useAuth() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  const verify = useCallback(async () => {
    const token = api.getToken();
    if (!token) {
      setAuthenticated(false);
      return;
    }
    try {
      const data = await api.get<AuthStatus>("/api/auth/verify");
      setAuthenticated(data.authenticated);
      setUserId(data.user_id);
    } catch {
      setAuthenticated(false);
    }
  }, []);

  useEffect(() => {
    verify();
  }, [verify]);

  const login = useCallback(async (password: string) => {
    const data = await api.post<{ token: string }>("/api/auth/login", {
      password,
    });
    api.setToken(data.token);
    setAuthenticated(true);
    return data;
  }, []);

  const logout = useCallback(() => {
    api.setToken(null);
    setAuthenticated(false);
    setUserId(null);
  }, []);

  return { authenticated, userId, login, logout, verify };
}
