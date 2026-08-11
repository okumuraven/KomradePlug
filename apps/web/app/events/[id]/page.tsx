"use client";

import EventDetail from "@/features/events/EventDetail";
import BottomNav from "@/components/ui/BottomNav";

export default function EventDetailPage() {
  return (
    <div className="min-h-screen bg-dark">
      <EventDetail />
      <BottomNav />
    </div>
  );
}
