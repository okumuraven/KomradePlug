import { CampusesRepository } from './campuses.repository';
import Redis from 'ioredis';

export class CampusesService {
  private CACHE_KEY = 'campuses:list';
  private CACHE_TTL = 60 * 60 * 24; // 24 hours

  constructor(
    private repository: CampusesRepository,
    private redis: Redis
  ) {}

  async getAllCampuses() {
    // Try cache first
    const cached = await this.redis.get(this.CACHE_KEY);
    if (cached) {
      return JSON.parse(cached);
    }

    // Fetch from DB
    const campuses = await this.repository.findAll();

    // Store in cache
    await this.redis.set(
      this.CACHE_KEY,
      JSON.stringify(campuses),
      'EX',
      this.CACHE_TTL
    );

    return campuses;
  }

  async getCampusById(id: string) {
    return this.repository.findById(id);
  }
}
