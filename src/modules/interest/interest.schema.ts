import { emailField, honeypotField, campaignFields } from '@/shared/validation/lead-fields';
import { z } from 'zod';

export const interestInputSchema = z.object({
  email: emailField,
  leadSource: z.string().trim().max(100).default('footer_interest'),
  ...campaignFields,
  
  // Honeypot field for bot protection (should be empty in valid requests)
  website: honeypotField,
});

export type InterestInput = z.infer<typeof interestInputSchema>;
