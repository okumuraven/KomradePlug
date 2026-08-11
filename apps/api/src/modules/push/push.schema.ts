import { z } from 'zod';

export const PushSubscriptionKeysSchema = z.object({
  p256dh: z.string(),
  auth: z.string(),
});

export const SubscribeBodySchema = z.object({
  endpoint: z.string().url(),
  keys: PushSubscriptionKeysSchema,
});

export type SubscribeBody = z.infer<typeof SubscribeBodySchema>;

export const UnsubscribeBodySchema = z.object({
  endpoint: z.string().url(),
});

export type UnsubscribeBody = z.infer<typeof UnsubscribeBodySchema>;
