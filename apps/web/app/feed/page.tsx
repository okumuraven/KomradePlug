"use client";

import CampusFeed from "@/features/feed/CampusFeed";
import BottomNav from "@/components/ui/BottomNav";
import { useRequireAuth } from "@/lib/authGuards";

export default function FeedPage() {
  const { isReady } = useRequireAuth();

  if (!isReady) return null;

  return (
    <div className="min-h-screen bg-dark">
      <CampusFeed />
      <BottomNav />
    </div>
  );
}
