import { Event } from './events.schema';

export interface EventWithCampus extends Event {
  campus: {
    name: string;
    slug: string;
  };
  _count?: {
    rsvps: number;
  };
}

export interface EventFilters {
  campusId?: string;
  category?: string;
  entryType?: string;
  date?: string;
}
