import { ConfigService } from '@nestjs/config';
export interface EnquiryEmailPayload {
    name: string;
    company?: string | null;
    country: string;
    email: string;
    phone?: string | null;
    productName?: string | null;
    quantity: string;
    message: string;
}
export declare class MailService {
    private readonly configService;
    private readonly logger;
    private readonly transporter;
    constructor(configService: ConfigService);
    sendEnquiryNotification(payload: EnquiryEmailPayload, overrideRecipient?: string | null): Promise<boolean>;
}
