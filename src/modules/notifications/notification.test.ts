import { it } from 'node:test';
import assert from 'node:assert/strict';
import { NotificationService } from './notification.service';
import type { SendEmailPayload } from '@/infrastructure/email/email.provider';

it('escapes user-controlled HTML in confirmation and internal email templates', async () => {
  const sent: SendEmailPayload[] = [];
  const service = new NotificationService({ send: async payload => { sent.push(payload); } });
  await service.sendConsumerWaitlistConfirmation({ email: 'user@example.com', name: '<img src=x onerror=alert(1)>' });
  const business = { email: 'user@example.com', contactName: '<b>Jane</b>', businessName: 'A & B', businessType: 'Gym', message: '<script>alert(1)</script>' };
  await service.sendBusinessEnquiryConfirmation(business);
  await service.sendInternalBusinessEnquiryAlert(business);
  assert.equal(sent.length, 3);
  assert.ok(sent[0].html.includes('&lt;img'));
  assert.ok(sent[1].html.includes('A &amp; B'));
  assert.ok(sent[2].html.includes('&lt;script&gt;'));
  for (const email of sent) assert.ok(!email.html.includes('<script>') && !email.html.includes('<img'));
});
it('propagates delivery failures to the calling service', async () => {
  const service = new NotificationService({ send: async () => { throw new Error('SMTP failed'); } });
  await assert.rejects(service.sendConsumerWaitlistConfirmation({ email: 'user@example.com' }), /SMTP failed/);
});
