import { slugify } from '@komrade/utils';
import { OrganisationsRepository } from './organisations.repository';
import { CreateOrganisationBody, UpdateOrganisationBody } from './organisations.schema';

export class OrganisationsService {
  constructor(private repository: OrganisationsRepository) {}

  async create(data: CreateOrganisationBody, createdById: string) {
    const baseSlug = slugify(data.name);
    let slug = baseSlug;
    let attempt = 0;
    while (await this.repository.findBySlug(slug)) {
      attempt += 1;
      slug = `${baseSlug}-${attempt}`;
    }

    return this.repository.create({ ...data, slug, createdById });
  }

  async list(campusId?: string) {
    return this.repository.findMany(campusId);
  }

  async getById(id: string) {
    return this.repository.findById(id);
  }

  async getMine(userId: string) {
    return this.repository.findCreatedBy(userId);
  }

  async update(id: string, data: UpdateOrganisationBody, requesterId: string) {
    const org = await this.repository.findById(id);
    if (!org) throw new Error('Organisation not found');
    if (org.createdById !== requesterId) throw new Error('Only the club admin can edit this page');
    return this.repository.update(id, data);
  }

  async getEvents(organisationId: string) {
    return this.repository.getEvents(organisationId);
  }

  /** Throws unless `userId` is the creator/admin of the organisation. */
  async assertCanPostAs(organisationId: string, userId: string): Promise<void> {
    const org = await this.repository.findById(organisationId);
    if (!org) throw new Error('Organisation not found');
    if (org.createdById !== userId) throw new Error('You do not manage this organisation');
  }
}
