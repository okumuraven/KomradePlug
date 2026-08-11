import { PrismaClient } from '@prisma/client';

export class RsvpRepository {
  constructor(private prisma: PrismaClient) {}

  async upsert(userId: string, eventId: string, isSolo: boolean) {
    return this.prisma.rsvp.upsert({
      where: {
        userId_eventId: { userId, eventId },
      },
      update: { isSolo },
      create: { userId, eventId, isSolo },
    });
  }

  async delete(userId: string, eventId: string) {
    return this.prisma.rsvp.delete({
      where: {
        userId_eventId: { userId, eventId },
      },
    });
  }

  async countByEvent(eventId: string) {
    return this.prisma.rsvp.count({
      where: { eventId },
    });
  }
}
