"use client";

import WekaEventForm from "@/features/events/WekaEventForm";
import BottomNav from "@/components/ui/BottomNav";
import { useRequireAuth } from "@/lib/authGuards";

export default function NewEventPage() {
  const { isReady } = useRequireAuth();

  if (!isReady) return null;

  return (
    <div className="min-h-screen bg-dark p-6">
      <header className="mb-8">
        <h1 className="text-3xl heading">WEKA EVENT</h1>
        <p className="text-gray-500 font-medium">Plug your campo to the latest vibe.</p>
      </header>

      <WekaEventForm />
      <BottomNav />
    </div>
  );
}
