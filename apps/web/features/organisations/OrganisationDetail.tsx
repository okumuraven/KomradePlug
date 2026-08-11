"use client";

import useSWR from 'swr';
import api from '@/lib/api';
import { useParams } from 'next/navigation';
import { MapPin, Users } from 'lucide-react';
import FollowButton from '../shared/FollowButton';
import EventCard from '../events/EventCard';

const fetcher = (url: string) => api.get(url).then((res) => res.data);

export default function OrganisationDetail() {
  const { id } = useParams();
  const { data: org, isLoading: orgLoading } = useSWR(id ? `/organisations/${id}` : null, fetcher);
  const { data: events, isLoading: eventsLoading } = useSWR(id ? `/organisations/${id}/events` : null, fetcher);

  if (orgLoading) return <div className="p-10 text-center text-gray-500">Loading club page...</div>;
  if (!org) return <div className="p-10 text-center text-red-400">Club not found.</div>;

  return (
    <div className="pb-32 bg-dark min-h-screen">
      <div className="p-6 space-y-4 border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary font-black text-2xl overflow-hidden shrink-0">
            {org.logoUrl ? (
              <img src={org.logoUrl} alt={org.name} className="w-full h-full object-cover" />
            ) : (
              org.name.charAt(0)
            )}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl heading">{org.name}</h1>
            <div className="flex items-center gap-3 text-xs text-gray-500 font-bold uppercase mt-1">
              <span className="flex items-center gap-1">
                <MapPin size={12} />
                {org.campus?.name}
              </span>
              <span className="flex items-center gap-1">
                <Users size={12} />
                {org._count?.followers ?? 0} following
              </span>
            </div>
          </div>
        </div>

        {org.description && <p className="text-gray-300 text-sm leading-relaxed">{org.description}</p>}

        <FollowButton targetType="organisation" targetId={org.id} initiallyFollowing={false} />
      </div>

      <div className="px-6 pt-6 space-y-6">
        <h2 className="text-lg font-bold text-white">Events</h2>
        {eventsLoading ? (
          <p className="text-gray-500 text-sm">Loading events...</p>
        ) : events?.length === 0 ? (
          <p className="text-gray-500 text-sm">No events posted yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {events?.map((event: any) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
