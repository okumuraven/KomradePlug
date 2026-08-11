"use client";

import { Share2 } from 'lucide-react';

interface WhatsAppShareProps {
  event: any;
}

export default function WhatsAppShare({ event }: WhatsAppShareProps) {
  const share = () => {
    const text = `🔌 *${event.title}* at *${event.campus.name}*\n\n📅 Date: ${new Date(event.date).toLocaleDateString('en-KE', { weekday: 'long', day: 'numeric', month: 'long' })}\n📍 Venue: ${event.venue}\n\nCheck it out on Komrade Plug:\n${window.location.href}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <button 
      onClick={share}
      className="btn bg-[#25D366] text-white font-bold w-full h-12 flex items-center justify-center gap-2 rounded-xl shadow-lg shadow-green-100 hover:opacity-90 transition-opacity"
    >
      <Share2 size={20} />
      Share to WhatsApp
    </button>
  );
}
