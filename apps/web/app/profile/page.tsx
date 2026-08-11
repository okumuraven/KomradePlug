"use client";

import useSWR from "swr";
import Link from "next/link";
import api from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { useRequireAuth } from "@/lib/authGuards";
import BottomNav from "@/components/ui/BottomNav";
import NotificationPrompt from "@/features/shared/NotificationPrompt";
import { LogOut, Settings, Calendar, Heart, Users, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

const fetcher = (url: string) => api.get(url).then((res) => res.data);

export default function ProfilePage() {
  const { isReady } = useRequireAuth();
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const { data: myClubs } = useSWR(isReady ? "/organisations/mine" : null, fetcher);
  const { data: followedOrganisers } = useSWR(isReady ? "/follows/organisers" : null, fetcher);
  const { data: followedOrgs } = useSWR(isReady ? "/follows/organisations" : null, fetcher);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (!isReady || !user) return null;

  return (
    <div className="min-h-screen bg-dark pb-24">
      <header className="bg-dark-soft p-8 pt-12 text-center space-y-4 border-b border-white/5">
        <div className="w-24 h-24 bg-primary/10 text-primary rounded-3xl flex items-center justify-center text-3xl font-black mx-auto shadow-lg shadow-primary/10">
          {user.name.charAt(0)}
        </div>
        <div>
          <h1 className="text-2xl heading tracking-tight">{user.name}</h1>
          <p className="text-gray-500 text-sm font-medium">{user.email}</p>
        </div>
        <button className="btn bg-white/5 text-gray-300 px-6 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white/10">
          Edit Profile
        </button>
      </header>

      <main className="p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="card p-6 text-center space-y-2">
            <Calendar className="mx-auto text-primary" size={24} />
            <p className="text-2xl font-black text-white">0</p>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">My Events</p>
          </div>
          <div className="card p-6 text-center space-y-2">
            <Heart className="mx-auto text-secondary" size={24} />
            <p className="text-2xl font-black text-white">0</p>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">RSVPs</p>
          </div>
        </div>

        <div className="card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-black text-gray-500 uppercase tracking-widest">My Clubs</h2>
            <Link href="/organisations/new" className="text-primary text-xs font-bold flex items-center gap-1">
              <Plus size={14} /> Start a club
            </Link>
          </div>
          {myClubs?.length ? (
            <div className="space-y-2">
              {myClubs.map((org: any) => (
                <Link
                  key={org.id}
                  href={`/organisations/${org.id}`}
                  className="flex items-center gap-2 text-sm font-bold text-gray-300 hover:text-primary transition-colors"
                >
                  <Users size={14} className="text-gray-500" />
                  {org.name}
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">You haven't started a club page yet.</p>
          )}
        </div>

        {(followedOrganisers?.length > 0 || followedOrgs?.length > 0) && (
          <div className="card p-5 space-y-3">
            <h2 className="text-xs font-black text-gray-500 uppercase tracking-widest">Following</h2>
            <div className="space-y-2">
              {followedOrganisers?.map((follow: any) => (
                <p key={follow.id} className="text-sm font-bold text-gray-300">
                  {follow.organiser.name}
                </p>
              ))}
              {followedOrgs?.map((follow: any) => (
                <Link
                  key={follow.id}
                  href={`/organisations/${follow.organisation.id}`}
                  className="block text-sm font-bold text-gray-300 hover:text-primary transition-colors"
                >
                  {follow.organisation.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <NotificationPrompt />
          <button className="w-full card p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-3">
              <Settings size={20} className="text-gray-500" />
              <span className="font-bold text-gray-300">Account Settings</span>
            </div>
          </button>
          <button
            onClick={handleLogout}
            className="w-full card p-4 flex items-center justify-between hover:bg-red-500/10 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <LogOut size={20} className="text-gray-500 group-hover:text-red-400" />
              <span className="font-bold text-gray-300 group-hover:text-red-400">Logout</span>
            </div>
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
