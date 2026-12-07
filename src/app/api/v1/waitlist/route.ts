import { NextRequest } from 'next/server';
import { generateRequestId } from '@/shared/http/request-id';
import { sendSuccess, sendError } from '@/shared/http/api-response';
import { validateRequest } from '@/shared/http/validate-request';
import { waitlistInputSchema } from '@/modules/waitlist/waitlist.schema';
import { waitlistService } from '@/modules/waitlist/waitlist.service';

export async function POST(req: NextRequest) {
  const requestId = generateRequestId();
  
  try {
    const data = await validateRequest(req, waitlistInputSchema, 'waitlist', 5);

    // 3. Honeypot check for bots
    if (data.website) {
      // Fake successful response to reject spam silently
      return sendSuccess(
        { email: data.email },
        'Thank you for joining the Rawous waitlist. We will contact you when the first batch is ready.',
        requestId,
        201
      );
    }

    // 4. Register waitlist entry
    const { lead, isNew } = await waitlistService.register({
      name: data.name,
      email: data.email,
      city: data.city,
      drinkContext: data.drinkContext,
      leadSource: data.leadSource,
      utmSource: data.utmSource,
      utmMedium: data.utmMedium,
      utmCampaign: data.utmCampaign,
    });

    const responseMessage = isNew
      ? 'Thank you for joining the Rawous waitlist. We will contact you when the first batch is ready.'
      : 'You are already registered on our waitlist. We will keep you updated!';

    return sendSuccess(
      { email: lead.email, isNew },
      responseMessage,
      requestId,
      201
    );

  } catch (error) {
    return sendError(error, requestId);
  }
}
