import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer, { type Transporter } from 'nodemailer';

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

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: Transporter | null = null;

  constructor(private readonly configService: ConfigService) {
    const host = this.configService.get<string>('SMTP_HOST');
    const user = this.configService.get<string>('SMTP_USER');
    const pass = this.configService.get<string>('SMTP_PASS');
    if (host && host.trim().length > 0 && user && pass) {
      const port = Number(this.configService.get<string>('SMTP_PORT') ?? 587);
      const secure =
        this.configService.get<string>('SMTP_SECURE') === 'true';

      this.transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      });
    } else if (host) {
      this.logger.warn(
        'SMTP_HOST is set but SMTP_USER/SMTP_PASS are missing; enquiry emails disabled.',
      );
    }
  }

  async sendEnquiryNotification(
    payload: EnquiryEmailPayload,
    overrideRecipient?: string | null,
  ): Promise<boolean> {
    const to =
      overrideRecipient ||
      this.configService.get<string>('ENQUIRY_NOTIFY_EMAIL') ||
      this.configService.get<string>('ADMIN_EMAIL');

    if (!this.transporter || !to) {
      this.logger.log(
        `SMTP not configured; enquiry from ${payload.email} (${payload.country}) saved to DB only.`,
      );
      return false;
    }

    const from =
      this.configService.get<string>('SMTP_FROM') ?? 'noreply@ssjglobal.co.in';

    try {
      await this.transporter.sendMail({
        from,
        to,
        replyTo: payload.email,
        subject: `[SSJ GLOBAL LLP] New Trade Enquiry from ${payload.name} (${payload.country})`,
        text: [
          `New trade enquiry received via ssjglobal.co.in:`,
          `Name: ${payload.name}`,
          `Company: ${payload.company ?? 'N/A'}`,
          `Country: ${payload.country}`,
          `Email: ${payload.email}`,
          `Phone: ${payload.phone ?? 'N/A'}`,
          `Product: ${payload.productName ?? 'General'}`,
          `Quantity: ${payload.quantity}`,
          ``,
          `Message:`,
          payload.message,
        ].join('\n'),
      });
      return true;
    } catch (err) {
      this.logger.warn(
        `Failed to send enquiry email notification: ${(err as Error).message}`,
      );
      return false;
    }
  }
}
