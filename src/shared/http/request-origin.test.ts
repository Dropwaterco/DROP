import { it } from 'node:test';
import assert from 'node:assert/strict';
import { isAllowedRequestOrigin } from './request-origin';

const allowed = new Set(['https://www.rawous.com']);
it('accepts the deployed origin and a valid referer fallback', () => {
  assert.equal(isAllowedRequestOrigin('https://www.rawous.com', null, allowed), true);
  assert.equal(isAllowedRequestOrigin(null, 'https://www.rawous.com/contact', allowed), true);
});
it('rejects malformed referers, missing origins, and an explicit hostile origin', () => {
  assert.equal(isAllowedRequestOrigin(null, 'not a URL', allowed), false);
  assert.equal(isAllowedRequestOrigin(null, null, allowed), false);
  assert.equal(isAllowedRequestOrigin('https://evil.example', 'https://www.rawous.com', allowed), false);
  assert.equal(isAllowedRequestOrigin('null', null, allowed), false);
});
