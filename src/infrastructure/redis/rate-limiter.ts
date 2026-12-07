import { randomUUID } from 'node:crypto';
import { getRedisClient } from './client';
import { env } from '@/shared/config/env';
import { RateLimitError, ServiceUnavailableError } from '@/shared/errors/application-error';

export interface RateLimiterOptions {
  windowMs: number;
  max: number;
}

// One atomic operation across all instances; each request has a unique member.
export const SLIDING_WINDOW_SCRIPT = `
local nowParts = redis.call('TIME')
local now = tonumber(nowParts[1]) * 1000 + math.floor(tonumber(nowParts[2]) / 1000)
redis.call('ZREMRANGEBYSCORE', KEYS[1], '-inf', now - tonumber(ARGV[1]))
local count = redis.call('ZCARD', KEYS[1])
if count >= tonumber(ARGV[2]) then return 0 end
redis.call('ZADD', KEYS[1], now, ARGV[3])
redis.call('PEXPIRE', KEYS[1], ARGV[1])
return 1
`;

// Local development only. Bounded and swept on access; no background timers.
const memoryStore = new Map<string, { count: number; expiresAt: number }>();
const MAX_MEMORY_KEYS = 10000;

export async function rateLimit(key: string, options: RateLimiterOptions): Promise<void> {
  const { windowMs, max } = options;
  const redis = getRedisClient();
  if (redis) {
    try {
      const allowed = await redis.eval(SLIDING_WINDOW_SCRIPT, 1, `ratelimit:${key}`, windowMs, max, randomUUID());
      if (allowed === 0) throw new RateLimitError();
      if (allowed !== 1) throw new Error('Unexpected Redis response.');
      return;
    } catch (error) {
      if (error instanceof RateLimitError) throw error;
      // Do not silently disable distributed protection during an outage.
      throw new ServiceUnavailableError();
    }
  }
  if (env.NODE_ENV === 'production') throw new ServiceUnavailableError();

  const now = Date.now();
  for (const [storedKey, value] of memoryStore) {
    if (value.expiresAt <= now) memoryStore.delete(storedKey);
  }
  const entry = memoryStore.get(key);
  if (entry) {
    if (entry.count >= max) throw new RateLimitError();
    entry.count += 1;
  } else {
    if (memoryStore.size >= MAX_MEMORY_KEYS) throw new ServiceUnavailableError();
    memoryStore.set(key, { count: 1, expiresAt: now + windowMs });
  }
}
