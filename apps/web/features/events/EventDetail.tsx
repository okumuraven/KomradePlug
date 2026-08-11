"use client";

import useSWR from 'swr';
import api from '@/lib/api';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Calendar, MapPin, ChevronLeft, Info } from 'lucide-react';
import RsvpButton from '../shared/RsvpButton';
import WhatsAppShare from '../shared/WhatsAppShare';
import FollowButton from '../shared/FollowButton';
import PlugScoreBadge from '../shared/PlugScoreBadge';

const fetcher = (url: string) => api.get(url).then(res => res.data);

export default function EventDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { data: event, error, isLoading } = useSWR(`/events/${id}`, fetcher);

  if (isLoading) return <div className="p-10 text-center text-gray-500">Loading details...</div>;
  if (error) return <div className="p-10 text-center text-red-400">Event not found.</div>;

  const dateStr = new Date(event.date).toLocaleDateString('en-KE', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long', 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div className="pb-32 bg-dark min-h-screen">
      <div className="relative h-80 bg-dark-lighter">
        <button
          onClick={() => router.back()}
          className="absolute top-6 left-6 z-10 w-10 h-10 bg-black/60 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center active:scale-90 transition-transform text-white"
        >
          <ChevronLeft size={24} />
        </button>

        {event.posterUrl ? (
          <img src={event.posterUrl} alt={event.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600 font-bold uppercase text-xs tracking-widest">
            No Poster
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/10 to-transparent" />

        <div className="absolute bottom-6 right-6">
          <PlugScoreBadge score={event.plugScore} size="md" />
        </div>
      </div>

      <div className="px-6 -mt-6 relative z-10">
        <div className="card p-6">
          <div className="flex gap-2 mb-4">
            <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase tracking-wider">
              {event.category.replace('_', ' ')}
            </span>
            <span className="px-3 py-1 bg-secondary/10 text-secondary text-[10px] font-black rounded-full uppercase tracking-wider">
              {event.entryType}
            </span>
          </div>

          <h1 className="text-3xl heading leading-tight mb-4">
            {event.title}
          </h1>

          <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/5">
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Posted by</p>
              {event.organisation ? (
                <Link href={`/organisations/${event.organisation.id}`} className="font-bold text-white hover:text-primary transition-colors">
                  {event.organisation.name}
                </Link>
              ) : (
                <p className="font-bold text-white">{event.organiser.name}</p>
              )}
            </div>
            <FollowButton
              targetType={event.organisation ? 'organisation' : 'organiser'}
              targetId={event.organisation ? event.organisation.id : event.organiser.id}
              initiallyFollowing={false}
            />
          </div>

          <div className="space-y-4 text-gray-300">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                <Calendar size={20} className="text-gray-400" />
              </div>
              <div>
                <p className="font-bold text-white">Date & Time</p>
                <p className="text-sm">{dateStr}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                <MapPin size={20} className="text-gray-400" />
              </div>
              <div>
                <p className="font-bold text-white">Venue</p>
                <p className="text-sm">{event.venue} · {event.campus.name}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                <Info size={20} className="text-gray-400" />
              </div>
              <div>
                <p className="font-bold text-white">About the Event</p>
                <p className="text-sm leading-relaxed">{event.description}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <WhatsAppShare event={event} />
          <div className="flex gap-4">
            <RsvpButton eventId={event.id} initialCount={event._count.rsvps} isAttending={false} />
          </div>
        </div>
      </div>
    </div>
  );
}
