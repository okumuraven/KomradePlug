import { EventsRepository } from './events.repository';
import { CreateEventBody, EventQueryParams } from './events.schema';
import Redis from 'ioredis';
import { calculatePlugScore } from '@komrade/utils';
import { OrganisationsService } from '../organisations/organisations.service';
import { NotificationsService } from '../notifications/notifications.service';

export class EventsService {
  constructor(
    private repository: EventsRepository,
    private redis: Redis,
    private organisationsService?: OrganisationsService,
    private notificationsService?: NotificationsService
  ) {}

  async getEvents(queryParams: EventQueryParams) {
    const { campusId, category, entryType, date, page, limit } = queryParams;

    // Cache key based on filters
    const cacheKey = `events:feed:${campusId || 'all'}:${category || 'all'}:${entryType || 'all'}:${date || 'all'}:${page}`;

    const cached = await this.redis.get(cacheKey);
    if (cached) return JSON.parse(cached);

    const events = await this.repository.findMany({
      campusId,
      category,
      entryType,
      date: date ? new Date(date) : undefined,
      page,
      limit,
    });

    // Cache for 3 minutes as per spec
    await this.redis.set(cacheKey, JSON.stringify(events), 'EX', 180);

    return events;
  }

  async getEventDetail(id: string) {
    const cacheKey = `event:${id}`;
    const cached = await this.redis.get(cacheKey);
    if (cached) return JSON.parse(cached);

    const event = await this.repository.findById(id);
    if (event) {
      await this.redis.set(cacheKey, JSON.stringify(event), 'EX', 120);
    }
    return event;
  }

  async createEvent(data: CreateEventBody, organiserId: string) {
    if (data.organisationId) {
      await this.organisationsService?.assertCanPostAs(data.organisationId, organiserId);
    }

    const event = await this.repository.create({ ...data, organiserId });

    // Invalidate campus feed cache
    await this.invalidateCampusCache(data.campusId);

    // Fire-and-forget: a push failure should never fail event creation.
    this.notificationsService
      ?.notifyNewEvent({
        eventId: event.id,
        eventTitle: event.title,
        organiserId,
        organiserName: event.organiser.name,
        organisationId: event.organisationId,
        organisationName: event.organisation?.name ?? null,
      })
      .catch((err) => console.error('Failed to send new-event notifications:', err));

    return event;
  }

  async shareEvent(id: string) {
    const event = await this.repository.incrementShareCount(id);
    await this.recalculateScore(id);
    // Invalidate cache
    await this.redis.del(`event:${id}`);
    return event;
  }

  async recalculateScore(id: string) {
    const event = await this.repository.findById(id);
    if (!event) return;

    const score = calculatePlugScore(
      event._count.rsvps,
      event.shareCount,
      event.createdAt
    );

    await this.repository.updatePlugScore(id, score);
  }

  private async invalidateCampusCache(campusId: string) {
    const keys = await this.redis.keys(`events:feed:${campusId}:*`);
    if (keys.length > 0) {
      await this.redis.del(...keys);
    }
    // Also invalidate 'all' campus feed if it's an inter-campo event (handled generally for simplicity)
    const allKeys = await this.redis.keys(`events:feed:all:*`);
    if (allKeys.length > 0) {
      await this.redis.del(...allKeys);
    }
  }
}
