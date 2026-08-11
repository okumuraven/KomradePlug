"use client";

import CreateOrganisationForm from "@/features/organisations/CreateOrganisationForm";
import BottomNav from "@/components/ui/BottomNav";
import { useRequireAuth } from "@/lib/authGuards";

export default function NewOrganisationPage() {
  const { isReady } = useRequireAuth();

  if (!isReady) return null;

  return (
    <div className="min-h-screen bg-dark p-6 pb-24">
      <header className="mb-8">
        <h1 className="text-3xl heading">START A CLUB PAGE</h1>
        <p className="text-gray-500 font-medium">Give your society a home comrades can follow.</p>
      </header>

      <CreateOrganisationForm />
      <BottomNav />
    </div>
  );
}
