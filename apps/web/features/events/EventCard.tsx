import { MapPin, Users } from 'lucide-react';
import Link from 'next/link';
import PlugScoreBadge from '../shared/PlugScoreBadge';

interface EventCardProps {
  event: any;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <Link href={`/events/${event.id}`} className="block">
      <div className="card group active:scale-[0.98] transition-transform">
        <div className="relative h-48 bg-dark-lighter">
          {event.posterUrl ? (
            <img src={event.posterUrl} alt={event.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-600 font-bold uppercase text-xs tracking-widest">
              No Poster
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
          <div className="absolute top-3 right-3">
            <PlugScoreBadge score={event.plugScore} />
          </div>
          <div className="absolute bottom-3 left-3 flex gap-1">
            <span className="px-2 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold rounded uppercase">
              {event.entryType}
            </span>
          </div>
        </div>

        <div className="p-4">
          {event.organisation && (
            <p className="text-[10px] font-black text-secondary uppercase tracking-widest mb-1">
              {event.organisation.name}
            </p>
          )}
          <h3 className="font-bold text-white group-hover:text-primary transition-colors line-clamp-1">
            {event.title}
          </h3>

          <div className="mt-2 space-y-1 text-sm text-gray-400">
            <div className="flex items-center gap-1.5">
              <MapPin size={14} className="text-gray-500" />
              <span className="line-clamp-1">{event.venue} · {event.campus.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Users size={14} className="text-gray-500" />
                <span>{event._count.rsvps} RSVPs</span>
              </div>
              <span className="font-bold text-primary">
                {new Date(event.date).toLocaleDateString('en-KE', { weekday: 'short', day: 'numeric', month: 'short' })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
