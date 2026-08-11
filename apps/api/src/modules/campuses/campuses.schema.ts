import { z } from 'zod';

export const CampusSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  location: z.string(),
  logoUrl: z.string().url().nullable().optional(),
});

export type Campus = z.infer<typeof CampusSchema>;

export const GetCampusParamsSchema = z.object({
  id: z.string().uuid(),
});

export type GetCampusParams = z.infer<typeof GetCampusParamsSchema>;
