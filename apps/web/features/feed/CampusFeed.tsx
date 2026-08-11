"use client";

import useSWR from 'swr';
import Link from 'next/link';
import api from '@/lib/api';
import EventCard from '../events/EventCard';
import { useAuthStore } from '@/store/authStore';

const fetcher = (url: string) => api.get(url).then(res => res.data);

export default function CampusFeed() {
  const user = useAuthStore(state => state.user);
  const { data: events, error, isLoading } = useSWR(
    user ? `/events?campusId=${user.campusId}` : null,
    fetcher
  );

  if (isLoading) return <div className="p-6 text-center text-gray-500">Loading events...</div>;
  if (error) return <div className="p-6 text-center text-red-400">Failed to load events.</div>;

  return (
    <div className="space-y-6 pb-8">
      <header className="px-6 pt-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl heading">Your Feed</h2>
          <p className="text-sm text-gray-500 font-medium">What's happening in your campo</p>
        </div>
        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-black">
          {user?.name.charAt(0)}
        </div>
      </header>

      {events?.length === 0 ? (
        <div className="px-6 py-20 text-center space-y-4">
          <div className="text-5xl">📭</div>
          <h3 className="text-lg font-bold text-white">No events yet</h3>
          <p className="text-gray-500">Be the first comrade to plug an event here!</p>
          <Link href="/events/new" className="btn btn-primary inline-flex">Weka Event</Link>
        </div>
      ) : (
        <div className="px-6 grid grid-cols-1 gap-6 pb-24">
          {events?.map((event: any) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
