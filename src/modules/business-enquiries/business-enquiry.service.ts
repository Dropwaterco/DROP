import { businessEnquiryRepository } from './business-enquiry.repository';
import { CreateBusinessEnquiryDto, BusinessEnquiryRecord } from './business-enquiry.types';
import { notificationService } from '../notifications/notification.service';
import { DuplicateResourceError } from '@/shared/errors/application-error';

export class BusinessEnquiryService {
  constructor(
    private readonly repository: Pick<typeof businessEnquiryRepository, 'findRecent' | 'create'> = businessEnquiryRepository,
    private readonly notifications: Pick<typeof notificationService, 'sendBusinessEnquiryConfirmation' | 'sendInternalBusinessEnquiryAlert'> = notificationService,
  ) {}

  /**
   * Submit a new B2B business enquiry
   */
  public async submitEnquiry(
    dto: CreateBusinessEnquiryDto
  ): Promise<BusinessEnquiryRecord> {
    // Prevent duplicate B2B submissions within a 2-minute interval
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    const existingRecent = await this.repository.findRecent(
      dto.email,
      dto.businessName,
      twoMinutesAgo
    );

    if (existingRecent) {
      throw new DuplicateResourceError(
        'We have already received an enquiry for this business recently. Please wait a moment.'
      );
    }

    const enquiry = await this.repository.create(dto);

    const notification = {
      businessName: enquiry.businessName,
      contactName: enquiry.contactName,
      email: enquiry.email,
      phone: enquiry.phone || undefined,
      businessType: enquiry.businessType,
      city: enquiry.city || undefined,
      monthlyRequirement: enquiry.monthlyRequirement || undefined,
      message: enquiry.message || undefined,
    };
    // Await both attempts so a serverless runtime cannot freeze pending work.
    const results = await Promise.allSettled([
      this.notifications.sendBusinessEnquiryConfirmation(notification),
      this.notifications.sendInternalBusinessEnquiryAlert(notification),
    ]);
    if (results.some(result => result.status === 'rejected')) {
      console.error('A business enquiry notification failed; the enquiry remains saved.');
    }

    return enquiry;
  }
}

export const businessEnquiryService = new BusinessEnquiryService();
