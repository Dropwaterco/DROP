import { it } from 'node:test';
import assert from 'node:assert/strict';
import { waitlistInputSchema } from '@/modules/waitlist/waitlist.schema';
import { interestInputSchema } from '@/modules/interest/interest.schema';
import { businessEnquiryInputSchema } from '@/modules/business-enquiries/business-enquiry.schema';

it('normalizes email consistently across all lead entry points', () => {
  const email = '  Person@Example.COM  ';
  assert.equal(waitlistInputSchema.parse({ name: 'Jane', email }).email, 'person@example.com');
  assert.equal(interestInputSchema.parse({ email }).email, 'person@example.com');
  assert.equal(businessEnquiryInputSchema.parse({ businessName: 'Gym', contactName: 'Jane', businessType: 'Gym', email }).email, 'person@example.com');
});
it('rejects empty names and oversized campaign values', () => {
  assert.equal(waitlistInputSchema.safeParse({ name: '  ', email: 'person@example.com' }).success, false);
  assert.equal(interestInputSchema.safeParse({ email: 'person@example.com', utmSource: 'x'.repeat(101) }).success, false);
});
