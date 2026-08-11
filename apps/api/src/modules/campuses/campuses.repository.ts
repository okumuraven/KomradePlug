import { PrismaClient } from '@prisma/client';

export class CampusesRepository {
  constructor(private prisma: PrismaClient) {}

  async findAll() {
    return this.prisma.campus.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async findById(id: string) {
    return this.prisma.campus.findUnique({
      where: { id },
    });
  }

  async findBySlug(slug: string) {
    return this.prisma.campus.findUnique({
      where: { slug },
    });
  }
}
