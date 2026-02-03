"use client";

import { ReactNode } from "react";
import { useAuth } from "@/app/hooks/use-auth";

interface AuthGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function AuthGuard({ children, fallback }: AuthGuardProps) {
  const { authenticated } = useAuth();

  if (authenticated === null) {
    // Still checking
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!authenticated) {
    if (fallback) return <>{fallback}</>;
    // Redirect to login
    if (typeof window !== "undefined") {
      window.location.href = "/login/";
    }
    return null;
  }

  return <>{children}</>;
}
