import { z } from 'zod';

export const RsvpSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  eventId: z.string().uuid(),
  isSolo: z.boolean().default(false),
  createdAt: z.date(),
});

export type Rsvp = z.infer<typeof RsvpSchema>;

export const ToggleRsvpSchema = z.object({
  isSolo: z.boolean().optional(),
});

export type ToggleRsvpBody = z.infer<typeof ToggleRsvpSchema>;
