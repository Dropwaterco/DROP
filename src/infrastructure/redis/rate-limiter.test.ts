import { it } from 'node:test';
import assert from 'node:assert/strict';
import { rateLimit } from './rate-limiter';
import { env } from '@/shared/config/env';
import { RateLimitError, ServiceUnavailableError } from '@/shared/errors/application-error';

it('enforces the per-key limit under simultaneous requests in development', async () => {
  const results = await Promise.allSettled(Array.from({ length: 10 }, () => rateLimit('concurrent-test', { max: 3, windowMs: 1000 })));
  assert.equal(results.filter(result => result.status === 'fulfilled').length, 3);
  for (const result of results) {
    if (result.status === 'rejected') assert.ok(result.reason instanceof RateLimitError);
  }
  await assert.doesNotReject(rateLimit('other-client', { max: 3, windowMs: 1000 }));
});
it('never falls back to process memory in production', async () => {
  const mode = env.NODE_ENV;
  env.NODE_ENV = 'production';
  try {
    await assert.rejects(rateLimit('production-client', { max: 3, windowMs: 1000 }), ServiceUnavailableError);
  } finally { env.NODE_ENV = mode; }
});
