import { FollowsRepository } from '../follows/follows.repository';
import { PushRepository } from '../push/push.repository';
import webpush from '../../utils/webpush';

interface NotifyNewEventInput {
  eventId: string;
  eventTitle: string;
  organiserId: string;
  organiserName: string;
  organisationId?: string | null;
  organisationName?: string | null;
}

export class NotificationsService {
  constructor(
    private followsRepository: FollowsRepository,
    private pushRepository: PushRepository
  ) {}

  /**
   * Best-effort push fan-out to everyone following the organiser (and the
   * organisation, if the event was posted as one). Never throws - a push
   * failure should never block or fail event creation.
   */
  async notifyNewEvent(input: NotifyNewEventInput): Promise<void> {
    const organiserFollowerIds = await this.followsRepository.getFollowerIdsOfOrganiser(input.organiserId);
    const orgFollowerIds = input.organisationId
      ? await this.followsRepository.getFollowerIdsOfOrganisation(input.organisationId)
      : [];

    const followerIds = Array.from(new Set([...organiserFollowerIds, ...orgFollowerIds]));
    if (followerIds.length === 0) return;

    const subscriptions = await this.pushRepository.findByUserIds(followerIds);
    if (subscriptions.length === 0) return;

    const posterName = input.organisationName || input.organiserName;
    const payload = JSON.stringify({
      title: `🔌 ${posterName} just posted an event`,
      body: input.eventTitle,
      url: `/events/${input.eventId}`,
    });

    const results = await Promise.allSettled(
      subscriptions.map((sub) =>
        webpush.sendNotification({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }, payload)
      )
    );

    const deadEndpoints: string[] = [];
    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        const statusCode = (result.reason as { statusCode?: number })?.statusCode;
        if (statusCode === 404 || statusCode === 410) {
          deadEndpoints.push(subscriptions[index].endpoint);
        } else {
          console.error('Push send failed:', result.reason);
        }
      }
    });

    await Promise.all(deadEndpoints.map((endpoint) => this.pushRepository.deleteByEndpoint(endpoint)));
  }
}
