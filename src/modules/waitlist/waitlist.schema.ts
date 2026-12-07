import { emailField, honeypotField, campaignFields } from '@/shared/validation/lead-fields';
import { z } from 'zod';

export const waitlistInputSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.').max(100, 'Name is too long.'),
  email: emailField,
  city: z.string().trim().max(100, 'City is too long.').optional().nullable(),
  drinkContext: z.string().trim().max(100, 'Context is too long.').optional().nullable(),
  leadSource: z.string().trim().max(100, 'Lead source is too long.').default('homepage_waitlist'),
  ...campaignFields,
  
  // Honeypot field for bot protection (should be empty in valid consumer requests)
  website: honeypotField,
});

export type WaitlistInput = z.infer<typeof waitlistInputSchema>;
