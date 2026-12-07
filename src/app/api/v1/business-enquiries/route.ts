import { NextRequest } from 'next/server';
import { generateRequestId } from '@/shared/http/request-id';
import { sendSuccess, sendError } from '@/shared/http/api-response';
import { validateRequest } from '@/shared/http/validate-request';
import { businessEnquiryInputSchema } from '@/modules/business-enquiries/business-enquiry.schema';
import { businessEnquiryService } from '@/modules/business-enquiries/business-enquiry.service';

export async function POST(req: NextRequest) {
  const requestId = generateRequestId();
  
  try {
    const data = await validateRequest(req, businessEnquiryInputSchema, 'business-enquiries', 3);

    // 3. Honeypot check for bots
    if (data.website) {
      // Fake successful response to reject spam silently
      return sendSuccess(
        { email: data.email },
        'Thank you for reaching out to Rawous. We have received your enquiry and will contact you shortly.',
        requestId,
        201
      );
    }

    // 4. Submit enquiry
    const enquiry = await businessEnquiryService.submitEnquiry({
      businessName: data.businessName,
      contactName: data.contactName,
      email: data.email,
      phone: data.phone,
      businessType: data.businessType,
      city: data.city,
      monthlyRequirement: data.monthlyRequirement,
      message: data.message,
      enquirySource: data.enquirySource,
    });

    return sendSuccess(
      { id: enquiry.id, businessName: enquiry.businessName },
      'Thank you for reaching out to Rawous. We have received your enquiry and will contact you shortly.',
      requestId,
      201
    );

  } catch (error) {
    return sendError(error, requestId);
  }
}
