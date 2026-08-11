import { Organisation, Prisma, PrismaClient } from '@prisma/client';
import { CreateOrganisationBody, UpdateOrganisationBody } from './organisations.schema';

export class OrganisationsRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateOrganisationBody & { slug: string; createdById: string }): Promise<Organisation> {
    return this.prisma.organisation.create({ data });
  }

  async findMany(campusId?: string) {
    const where: Prisma.OrganisationWhereInput = campusId ? { campusId } : {};
    return this.prisma.organisation.findMany({
      where,
      include: {
        campus: { select: { name: true, slug: true } },
        _count: { select: { followers: true } },
      },
      orderBy: { name: 'asc' },
    });
  }

  async findById(id: string) {
    return this.prisma.organisation.findUnique({
      where: { id },
      include: {
        campus: { select: { name: true, slug: true } },
        _count: { select: { followers: true } },
      },
    });
  }

  async findBySlug(slug: string) {
    return this.prisma.organisation.findUnique({ where: { slug } });
  }

  async findCreatedBy(userId: string) {
    return this.prisma.organisation.findMany({
      where: { createdById: userId },
      orderBy: { name: 'asc' },
    });
  }

  async update(id: string, data: UpdateOrganisationBody) {
    return this.prisma.organisation.update({ where: { id }, data });
  }

  async getEvents(organisationId: string) {
    return this.prisma.event.findMany({
      where: { organisationId },
      include: {
        campus: { select: { name: true, slug: true } },
        _count: { select: { rsvps: true } },
      },
      orderBy: [{ plugScore: 'desc' }, { createdAt: 'desc' }],
    });
  }
}
