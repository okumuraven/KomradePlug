import { z } from 'zod';

export const FollowParamsSchema = z.object({
  id: z.string().uuid(),
});

export type FollowParams = z.infer<typeof FollowParamsSchema>;
