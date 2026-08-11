import { FollowsRepository } from './follows.repository';

export class FollowsService {
  constructor(private repository: FollowsRepository) {}

  async followOrganiser(followerId: string, organiserId: string) {
    if (followerId === organiserId) {
      throw new Error('You cannot follow yourself');
    }
    return this.repository.followOrganiser(followerId, organiserId);
  }

  async unfollowOrganiser(followerId: string, organiserId: string): Promise<void> {
    await this.repository.unfollowOrganiser(followerId, organiserId);
  }

  async listFollowedOrganisers(followerId: string) {
    return this.repository.listFollowedOrganisers(followerId);
  }

  async followOrganisation(followerId: string, organisationId: string) {
    return this.repository.followOrganisation(followerId, organisationId);
  }

  async unfollowOrganisation(followerId: string, organisationId: string): Promise<void> {
    await this.repository.unfollowOrganisation(followerId, organisationId);
  }

  async listFollowedOrganisations(followerId: string) {
    return this.repository.listFollowedOrganisations(followerId);
  }
}
