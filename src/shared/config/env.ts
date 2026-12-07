import { z } from 'zod';

// Validate configured values; never silently substitute another environment.
export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  MONGODB_URI: z.string().trim().regex(/^mongodb(?:\+srv)?:\/\//).optional(),
  MONGODB_DATABASE: z.string().trim().min(1).default('Drop'),
  REDIS_URL: z.string().url().regex(/^rediss?:\/\//).optional(),
  SMTP_HOST: z.string().min(1).optional(),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
  SMTP_USER: z.string().min(1).optional(),
  SMTP_PASS: z.string().min(1).optional(),
  SMTP_FROM: z.string().email().default('no-reply@rawous.com'),
  TEAM_EMAIL: z.string().email().default('contactus@rawous.com'),
}).superRefine((value, context) => {
  const smtp = [value.SMTP_HOST, value.SMTP_USER, value.SMTP_PASS];
  if (smtp.some(Boolean) && !smtp.every(Boolean)) {
    context.addIssue({ code: 'custom', message: 'Configure SMTP_HOST, SMTP_USER and SMTP_PASS together.', path: ['SMTP_HOST'] });
  }
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  // Report field names only: Zod input values may contain credentials.
  throw new Error(`Invalid environment configuration: ${parsed.error.issues.map(issue => issue.path.join('.')).join(', ')}`);
}
export const env = parsed.data;
