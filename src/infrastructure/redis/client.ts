import Redis from 'ioredis';
import { env } from '@/shared/config/env';

const state = globalThis as typeof globalThis & { rateLimitRedis?: Redis };

export function getRedisClient(): Redis | null {
  if (!env.REDIS_URL) return null;
  if (!state.rateLimitRedis || state.rateLimitRedis.status === 'end') {
    state.rateLimitRedis = new Redis(env.REDIS_URL, {
      maxRetriesPerRequest: 1,
      connectTimeout: 3000,
      commandTimeout: 4000,
      lazyConnect: true,
      retryStrategy: times => times <= 2 ? 200 : null,
    });
    state.rateLimitRedis.on('error', () => {
      console.warn('Rate limit Redis connection unavailable.');
    });
  }
  return state.rateLimitRedis;
}
