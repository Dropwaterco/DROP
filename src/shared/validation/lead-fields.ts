import { z } from 'zod';

export const emailField = z.string().trim().email('Valid email is required.').max(150, 'Email is too long.').toLowerCase();
export const honeypotField = z.string().max(100).optional().nullable();
export const campaignFields = {
  utmSource: z.string().trim().max(100).optional().nullable(),
  utmMedium: z.string().trim().max(100).optional().nullable(),
  utmCampaign: z.string().trim().max(100).optional().nullable(),
};
