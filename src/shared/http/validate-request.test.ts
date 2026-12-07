import { it } from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getClientIp, validateRequest } from './validate-request';
import { BadRequestError, ValidationError } from '@/shared/errors/application-error';

function request(body: string, contentType = 'application/json') {
  return new NextRequest('https://www.rawous.com/api/v1/waitlist', {
    method: 'POST', headers: { 'content-type': contentType }, body,
  });
}
const schema = z.object({ name: z.string().trim().min(1) });
it('validates and transforms a valid request', async () => {
  assert.deepEqual(await validateRequest(request('{"name":" Jane "}'), schema, 'valid'), { name: 'Jane' });
});
it('rejects malformed JSON, incorrect media type, oversized bodies, and invalid fields', async () => {
  await assert.rejects(validateRequest(request('{'), schema, 'json'), BadRequestError);
  await assert.rejects(validateRequest(request('{}', 'text/plain'), schema, 'type'), BadRequestError);
  await assert.rejects(validateRequest(request(' '.repeat(16385)), schema, 'size'), BadRequestError);
  await assert.rejects(validateRequest(request('{"name":" "}'), schema, 'fields'), (error: unknown) => {
    return error instanceof ValidationError && Boolean(error.fields?.name);
  });
});
it('uses only the first forwarded address for a stable rate limit key', () => {
  const req = new Request('https://example.com', { headers: { 'x-forwarded-for': '203.0.113.1, 10.0.0.2' } });
  assert.equal(getClientIp(req), '203.0.113.1');
});
