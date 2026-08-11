"use client";

import { useState } from 'react';
import { Bell, BellPlus } from 'lucide-react';
import api from '@/lib/api';

interface FollowButtonProps {
  targetType: 'organiser' | 'organisation';
  targetId: string;
  initiallyFollowing: boolean;
  label?: string;
}

export default function FollowButton({ targetType, targetId, initiallyFollowing, label }: FollowButtonProps) {
  const [following, setFollowing] = useState(initiallyFollowing);
  const [loading, setLoading] = useState(false);

  const basePath = targetType === 'organiser' ? '/follows/organisers' : '/follows/organisations';

  const toggle = async () => {
    setLoading(true);
    const prev = following;
    setFollowing(!prev);

    try {
      if (prev) {
        await api.delete(`${basePath}/${targetId}`);
      } else {
        await api.post(`${basePath}/${targetId}`);
      }
    } catch (err) {
      setFollowing(prev);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`h-11 px-5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60 ${
        following ? 'bg-white/5 text-gray-300 border border-white/10' : 'bg-primary text-black'
      }`}
    >
      {following ? <Bell size={16} /> : <BellPlus size={16} />}
      {following ? 'Following' : label || 'Follow'}
    </button>
  );
}
