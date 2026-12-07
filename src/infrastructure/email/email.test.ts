import { it, mock } from 'node:test';
import assert from 'node:assert/strict';
import nodemailer from 'nodemailer';
import { SmtpEmailProvider } from './email.service';
import { env } from '@/shared/config/env';

it('creates the transport before the first send and reuses it', async () => {
  const previous = { SMTP_HOST: env.SMTP_HOST, SMTP_USER: env.SMTP_USER, SMTP_PASS: env.SMTP_PASS };
  Object.assign(env, { SMTP_HOST: 'smtp.example.com', SMTP_USER: 'test', SMTP_PASS: 'test' });
  let sent = 0;
  const transport = mock.method(nodemailer, 'createTransport', () => ({ sendMail: async () => { sent++; } }));
  try {
    const provider = new SmtpEmailProvider();
    const payload = { to: 'user@example.com', subject: 'Test', html: '<p>Test</p>' };
    await provider.send(payload);
    assert.equal(sent, 1);
    await provider.send(payload);
    assert.equal(sent, 2);
    assert.equal(transport.mock.callCount(), 1);
  } finally {
    transport.mock.restore();
    Object.assign(env, previous);
  }
});

it('reports missing configuration rather than pretending to send', async () => {
  await assert.rejects(new SmtpEmailProvider().send({ to: 'user@example.com', subject: 'Test', html: 'Test' }), /SMTP configuration is required/);
});
