import { RsvpRepository } from './rsvp.repository';
import { EventsRepository } from '../events/events.repository';
import { calculatePlugScore } from '@komrade/utils';
import Redis from 'ioredis';

export class RsvpService {
  constructor(
    private repository: RsvpRepository,
    private eventsRepository: EventsRepository,
    private redis: Redis
  ) {}

  async toggleRsvp(userId: string, eventId: string, isSolo: boolean = false) {
    const rsvp = await this.repository.upsert(userId, eventId, isSolo);
    await this.recalculateEventScore(eventId);
    
    // Invalidate caches
    await this.redis.del(`event:${eventId}`);
    
    return rsvp;
  }

  async cancelRsvp(userId: string, eventId: string) {
    await this.repository.delete(userId, eventId);
    await this.recalculateEventScore(eventId);
    
    // Invalidate caches
    await this.redis.del(`event:${eventId}`);
  }

  private async recalculateEventScore(eventId: string) {
    const event = await this.eventsRepository.findById(eventId);
    if (!event) return;

    const rsvpCount = await this.repository.countByEvent(eventId);
    const score = calculatePlugScore(
      rsvpCount,
      event.shareCount,
      event.createdAt
    );

    await this.eventsRepository.updatePlugScore(eventId, score);
    
    // Invalidate campus feed cache (coarse invalidation for simplicity)
    const keys = await this.redis.keys(`events:feed:${event.campusId}:*`);
    if (keys.length > 0) {
      await this.redis.del(...keys);
    }
  }
}
