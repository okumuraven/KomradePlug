"use client";

import OrganisationDetail from "@/features/organisations/OrganisationDetail";
import BottomNav from "@/components/ui/BottomNav";

export default function OrganisationDetailPage() {
  return (
    <div className="min-h-screen bg-dark">
      <OrganisationDetail />
      <BottomNav />
    </div>
  );
}
