import nodemailer, { type Transporter } from 'nodemailer';
import type { EmailProvider, SendEmailPayload } from './email.provider';
import { env } from '@/shared/config/env';

class DevelopmentEmailProvider implements EmailProvider {
  async send(): Promise<void> {
    console.info('Development email skipped. Configure SMTP to deliver notifications.');
  }
}

export class SmtpEmailProvider implements EmailProvider {
  private transporter?: Transporter;

  async send(payload: SendEmailPayload): Promise<void> {
    if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
      throw new Error('SMTP configuration is required to deliver email.');
    }
    // Synchronous transport creation avoids racing the first send against init.
    this.transporter ??= nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 10000,
    });
    await this.transporter.sendMail({ from: env.SMTP_FROM, ...payload });
  }
}

export const emailService: EmailProvider = env.SMTP_HOST || env.NODE_ENV === 'production'
  ? new SmtpEmailProvider()
  : new DevelopmentEmailProvider();
