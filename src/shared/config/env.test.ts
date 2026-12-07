import { it } from 'node:test';
import assert from 'node:assert/strict';
import { envSchema } from './env';

it('keeps build-only configuration valid without live database credentials', () => {
  const parsed = envSchema.parse({ NODE_ENV: 'production' });
  assert.equal(parsed.MONGODB_URI, undefined);
  assert.equal(parsed.MONGODB_DATABASE, 'Drop');
});
it('rejects malformed database URLs, invalid SMTP ports, and partial SMTP configuration', () => {
  assert.equal(envSchema.safeParse({ MONGODB_URI: 'https://example.com' }).success, false);
  assert.equal(envSchema.safeParse({ SMTP_PORT: 0 }).success, false);
  assert.equal(envSchema.safeParse({ SMTP_HOST: 'smtp.example.com' }).success, false);
});
