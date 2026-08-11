"use client";

import { useState } from 'react';
import api from '@/lib/api';

interface RsvpButtonProps {
  eventId: string;
  initialCount: number;
  isAttending: boolean;
}

export default function RsvpButton({ eventId, initialCount, isAttending: initialIsAttending }: RsvpButtonProps) {
  const [attending, setAttending] = useState(initialIsAttending);
  const [count, setCount] = useState(initialCount);
  const [loading, setLoading] = useState(false);

  const toggleRsvp = async () => {
    setLoading(true);
    // Optimistic UI
    const prevAttending = attending;
    const prevCount = count;
    
    setAttending(!attending);
    setCount(attending ? count - 1 : count + 1);

    try {
      if (attending) {
        await api.delete(`/events/${eventId}/rsvp`);
      } else {
        await api.post(`/events/${eventId}/rsvp`, { isSolo: false });
      }
    } catch (err) {
      // Rollback
      setAttending(prevAttending);
      setCount(prevCount);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={toggleRsvp}
      disabled={loading}
      className={`btn flex-1 h-14 rounded-xl font-bold text-lg transition-all active:scale-[0.98] ${
        attending
          ? 'bg-primary/10 text-primary border border-primary/30'
          : 'bg-primary text-black shadow-lg shadow-primary/20'
      }`}
    >
      {attending ? '✅ Niko Hii' : '🚀 Niko Hii'}
      <span className="ml-2 px-2 py-0.5 bg-black/10 rounded-full text-sm">
        {count}
      </span>
    </button>
  );
}
