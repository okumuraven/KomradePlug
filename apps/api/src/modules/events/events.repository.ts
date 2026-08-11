import { PrismaClient, Prisma } from '@prisma/client';
import { CreateEventBody } from './events.schema';

export class EventsRepository {
  constructor(private prisma: PrismaClient) {}

  async findMany(filters: {
    campusId?: string;
    category?: any;
    entryType?: any;
    date?: Date;
    page: number;
    limit: number;
  }) {
    const { campusId, category, entryType, date, page, limit } = filters;
    const skip = (page - 1) * limit;

    const where: Prisma.EventWhereInput = {};

    if (campusId) {
      where.OR = [{ campusId }, { isInterCampo: true }];
    }

    if (category) where.category = category;
    if (entryType) where.entryType = entryType;
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      where.date = {
        gte: startOfDay,
        lte: endOfDay,
      };
    }

    return this.prisma.event.findMany({
      where,
      include: {
        campus: { select: { name: true, slug: true } },
        organisation: { select: { id: true, name: true, logoUrl: true } },
        _count: { select: { rsvps: true } },
      },
      orderBy: [{ plugScore: 'desc' }, { createdAt: 'desc' }],
      skip,
      take: limit,
    });
  }

  async findById(id: string) {
    return this.prisma.event.findUnique({
      where: { id },
      include: {
        campus: { select: { name: true, slug: true } },
        organiser: { select: { id: true, name: true } },
        organisation: { select: { id: true, name: true, logoUrl: true } },
        _count: { select: { rsvps: true } },
      },
    });
  }

  async create(data: CreateEventBody & { organiserId: string }) {
    return this.prisma.event.create({
      data,
      include: {
        campus: { select: { name: true, slug: true } },
        organiser: { select: { id: true, name: true } },
        organisation: { select: { id: true, name: true, logoUrl: true } },
      },
    });
  }

  async update(id: string, data: Partial<CreateEventBody>) {
    return this.prisma.event.update({
      where: { id },
      data,
    });
  }

  async incrementShareCount(id: string) {
    return this.prisma.event.update({
      where: { id },
      data: { shareCount: { increment: 1 } },
    });
  }

  async updatePlugScore(id: string, plugScore: number) {
    return this.prisma.event.update({
      where: { id },
      data: { plugScore },
    });
  }
}
