"use client";

import { LoginForm } from "@/app/components/auth/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Hyperion</h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Sign in to continue
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
