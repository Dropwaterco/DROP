import { it } from 'node:test';
import assert from 'node:assert/strict';
import { sendError } from './api-response';
import { RateLimitError } from '@/shared/errors/application-error';

it('returns a controlled 500 even for null and non-Error throws', async () => {
  for (const error of [null, undefined, 'secret connection string']) {
    const response = sendError(error, 'request-test');
    assert.equal(response.status, 500);
    const body = await response.json();
    assert.equal(body.error.message, 'An unexpected error occurred.');
    assert.equal(body.requestId, 'request-test');
  }
});
it('preserves application error status and code', async () => {
  const response = sendError(new RateLimitError(), 'limited');
  assert.equal(response.status, 429);
  assert.equal((await response.json()).error.code, 'RATE_LIMIT_EXCEEDED');
});
