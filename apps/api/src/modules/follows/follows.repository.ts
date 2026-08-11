import { Follow, OrgFollow, PrismaClient } from '@prisma/client';

export class FollowsRepository {
  constructor(private prisma: PrismaClient) {}

  async followOrganiser(followerId: string, organiserId: string): Promise<Follow> {
    return this.prisma.follow.upsert({
      where: { followerId_organiserId: { followerId, organiserId } },
      update: {},
      create: { followerId, organiserId },
    });
  }

  async unfollowOrganiser(followerId: string, organiserId: string): Promise<void> {
    await this.prisma.follow.deleteMany({ where: { followerId, organiserId } });
  }

  async listFollowedOrganisers(followerId: string) {
    return this.prisma.follow.findMany({
      where: { followerId },
      include: { organiser: { select: { id: true, name: true } } },
    });
  }

  async getFollowerIdsOfOrganiser(organiserId: string): Promise<string[]> {
    const rows = await this.prisma.follow.findMany({
      where: { organiserId },
      select: { followerId: true },
    });
    return rows.map((r) => r.followerId);
  }

  async followOrganisation(followerId: string, organisationId: string): Promise<OrgFollow> {
    return this.prisma.orgFollow.upsert({
      where: { followerId_organisationId: { followerId, organisationId } },
      update: {},
      create: { followerId, organisationId },
    });
  }

  async unfollowOrganisation(followerId: string, organisationId: string): Promise<void> {
    await this.prisma.orgFollow.deleteMany({ where: { followerId, organisationId } });
  }

  async listFollowedOrganisations(followerId: string) {
    return this.prisma.orgFollow.findMany({
      where: { followerId },
      include: { organisation: true },
    });
  }

  async getFollowerIdsOfOrganisation(organisationId: string): Promise<string[]> {
    const rows = await this.prisma.orgFollow.findMany({
      where: { organisationId },
      select: { followerId: true },
    });
    return rows.map((r) => r.followerId);
  }
}
