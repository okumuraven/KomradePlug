"use client";

import ExploreGrid from "@/features/explore/ExploreGrid";
import BottomNav from "@/components/ui/BottomNav";

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-dark">
      <ExploreGrid />
      <BottomNav />
    </div>
  );
}
