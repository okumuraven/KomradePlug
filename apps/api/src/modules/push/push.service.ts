import { PushRepository } from './push.repository';
import { SubscribeBody } from './push.schema';

export class PushService {
  constructor(private repository: PushRepository) {}

  async subscribe(userId: string, data: SubscribeBody): Promise<void> {
    await this.repository.upsertSubscription(userId, data.endpoint, data.keys.p256dh, data.keys.auth);
  }

  async unsubscribe(endpoint: string): Promise<void> {
    await this.repository.deleteByEndpoint(endpoint);
  }

  getVapidPublicKey(): string {
    const key = process.env.VAPID_PUBLIC_KEY;
    if (!key) throw new Error('VAPID_PUBLIC_KEY is not configured');
    return key;
  }
}
