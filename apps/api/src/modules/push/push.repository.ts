import { PrismaClient, PushSubscription } from '@prisma/client';

export class PushRepository {
  constructor(private prisma: PrismaClient) {}

  async upsertSubscription(
    userId: string,
    endpoint: string,
    p256dh: string,
    auth: string
  ): Promise<PushSubscription> {
    return this.prisma.pushSubscription.upsert({
      where: { endpoint },
      update: { userId, p256dh, auth },
      create: { userId, endpoint, p256dh, auth },
    });
  }

  async deleteByEndpoint(endpoint: string): Promise<void> {
    await this.prisma.pushSubscription.deleteMany({ where: { endpoint } });
  }

  async findByUserIds(userIds: string[]): Promise<PushSubscription[]> {
    if (userIds.length === 0) return [];
    return this.prisma.pushSubscription.findMany({
      where: { userId: { in: userIds } },
    });
  }
}
