import { z } from 'zod';
import { EventCategory, EntryType, EventStatus } from '@prisma/client';

export const EventSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(3),
  description: z.string().min(10),
  campusId: z.string().uuid(),
  organiserId: z.string().uuid(),
  organisationId: z.string().uuid().optional().nullable(),
  category: z.nativeEnum(EventCategory),
  date: z.coerce.date(),
  endDate: z.coerce.date().optional().nullable(),
  venue: z.string(),
  entryType: z.nativeEnum(EntryType),
  price: z.number().optional().nullable(),
  mpesaDetails: z.string().optional().nullable(),
  posterUrl: z.string().url().optional().nullable(),
  posterPublicId: z.string().optional().nullable(),
  isInterCampo: z.boolean().default(false),
  plugScore: z.number().default(0),
  shareCount: z.number().default(0),
  status: z.nativeEnum(EventStatus).default(EventStatus.UPCOMING),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Event = z.infer<typeof EventSchema>;

export const CreateEventSchema = EventSchema.omit({
  id: true,
  organiserId: true,
  plugScore: true,
  shareCount: true,
  status: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateEventBody = z.infer<typeof CreateEventSchema>;

export const EventQueryParamsSchema = z.object({
  campusId: z.string().uuid().optional(),
  category: z.nativeEnum(EventCategory).optional(),
  entryType: z.nativeEnum(EntryType).optional(),
  date: z.string().optional(), // YYYY-MM-DD
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().default(20),
});

export type EventQueryParams = z.infer<typeof EventQueryParamsSchema>;
