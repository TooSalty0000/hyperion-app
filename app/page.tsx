"use client";

import { AuthGuard } from "@/app/components/auth/auth-guard";
import { TodoList } from "@/app/components/todo/todo-list";
import { ReminderList } from "@/app/components/reminder/reminder-list";
import { PushManager } from "@/app/components/push/push-manager";
import { InstallPrompt } from "@/app/components/push/install-prompt";
import { useAuth } from "@/app/hooks/use-auth";
import { Button } from "@/app/components/ui/button";

function Dashboard() {
  const { logout } = useAuth();

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 space-y-6">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold tracking-tight">Hyperion</span>
        <Button variant="ghost" size="sm" onClick={logout}>
          Sign out
        </Button>
      </div>

      <InstallPrompt />
      <TodoList />
      <ReminderList />
      <PushManager />
    </div>
  );
}

export default function Home() {
  return (
    <AuthGuard>
      <Dashboard />
    </AuthGuard>
  );
}
