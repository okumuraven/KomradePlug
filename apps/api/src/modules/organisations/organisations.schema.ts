import { z } from 'zod';

export const CreateOrganisationSchema = z.object({
  name: z.string().min(2),
  campusId: z.string().uuid(),
  description: z.string().optional(),
  logoUrl: z.string().url().optional(),
});

export type CreateOrganisationBody = z.infer<typeof CreateOrganisationSchema>;

export const UpdateOrganisationSchema = CreateOrganisationSchema.partial();

export type UpdateOrganisationBody = z.infer<typeof UpdateOrganisationSchema>;

export const OrganisationParamsSchema = z.object({
  id: z.string().uuid(),
});

export type OrganisationParams = z.infer<typeof OrganisationParamsSchema>;

export const ListOrganisationsQuerySchema = z.object({
  campusId: z.string().uuid().optional(),
});

export type ListOrganisationsQuery = z.infer<typeof ListOrganisationsQuerySchema>;
