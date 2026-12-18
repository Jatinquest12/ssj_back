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
    const passRaw = this.configService.get<string>('SMTP_PASS');
    const pass = passRaw?.replace(/\s+/g, '') ?? '';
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

  private fromAddress(): string {
    const raw =
      this.configService.get<string>('SMTP_FROM') ??
      this.configService.get<string>('MAIL_FROM') ??
      this.configService.get<string>('SMTP_USER') ??
      'ssjglobal.llp@gmail.com';
    // Strip wrapping quotes from .env values like "Name <email>"
    return raw.trim().replace(/^["']|["']$/g, '');
  }

  private formatEnquiryLines(payload: EnquiryEmailPayload): string[] {
    return [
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
    ];
  }

  async sendEnquiryNotification(
    payload: EnquiryEmailPayload,
    overrideRecipient?: string | null,
    whatsappNumber?: string | null,
  ): Promise<boolean> {
    const to =
      overrideRecipient ||
      this.configService.get<string>('ENQUIRY_NOTIFY_EMAIL') ||
      this.configService.get<string>('MAIL_TO') ||
      this.configService.get<string>('ADMIN_EMAIL');

    if (!this.transporter || !to) {
      this.logger.log(
        `SMTP not configured; enquiry from ${payload.email} (${payload.country}) saved to DB only.`,
      );
      return false;
    }

    const waDigits = (whatsappNumber ?? '919737440009').replace(/\D/g, '');
    const waLink = `https://wa.me/${waDigits}`;

    try {
      await this.transporter.sendMail({
        from: this.fromAddress(),
        to,
        replyTo: payload.email,
        subject: `[SSJ GLOBAL LLP] New Trade Enquiry from ${payload.name} (${payload.country})`,
        text: [
          `New trade enquiry received via ssjglobal.co.in:`,
          ...this.formatEnquiryLines(payload),
          ``,
          `WhatsApp desk: ${waLink}`,
          `Reply to customer on WhatsApp: https://wa.me/${(payload.phone ?? '').replace(/\D/g, '')}`,
        ].join('\n'),
      });
      this.logger.log(`Team enquiry email sent to ${to}`);
      return true;
    } catch (err) {
      this.logger.warn(
        `Failed to send enquiry email notification: ${(err as Error).message}`,
      );
      return false;
    }
  }

  async sendEnquiryThankYou(payload: EnquiryEmailPayload): Promise<boolean> {
    if (!this.transporter) {
      this.logger.warn(
        `SMTP not configured on this server; skipped thank-you email to ${payload.email}. Set SMTP_HOST, SMTP_USER, SMTP_PASS on Render.`,
      );
      return false;
    }

    try {
      await this.transporter.sendMail({
        from: this.fromAddress(),
        to: payload.email,
        replyTo: 'ssjglobal.llp@gmail.com',
        subject: 'Thank you for your enquiry — SSJ GLOBAL LLP',
        text: [
          `Dear ${payload.name},`,
          ``,
          `Thank you for contacting SSJ GLOBAL LLP. We have received your trade enquiry and our team will respond shortly.`,
          ``,
          `Summary of what you sent:`,
          `Company: ${payload.company ?? 'N/A'}`,
          `Country: ${payload.country}`,
          `Product: ${payload.productName ?? 'General'}`,
          `Quantity: ${payload.quantity}`,
          ``,
          `If you prefer WhatsApp, you can reach us at: https://wa.me/919737440009`,
          ``,
          `Regards,`,
          `SSJ GLOBAL LLP Trade Desk`,
          `ssjglobal.llp@gmail.com`,
          `+91 9737440009`,
        ].join('\n'),
      });
      this.logger.log(`Thank-you email sent to ${payload.email}`);
      return true;
    } catch (err) {
      this.logger.warn(
        `Failed to send thank-you email to ${payload.email}: ${(err as Error).message}`,
      );
      return false;
    }
  }

  /**
   * Optional WhatsApp ping to the trade desk via CallMeBot.
   * Set CALLMEBOT_APIKEY after activating the bot on that WhatsApp number:
   * https://www.callmebot.com/blog/free-api-whatsapp-messages/
   */
  async sendWhatsappTeamNotify(
    payload: EnquiryEmailPayload,
    whatsappNumber?: string | null,
  ): Promise<boolean> {
    const apiKey = this.configService.get<string>('CALLMEBOT_APIKEY')?.trim();
    const phone = (whatsappNumber ?? '919737440009').replace(/\D/g, '');
    if (!apiKey || !phone) {
      this.logger.log(
        'CALLMEBOT_APIKEY not set; skipped WhatsApp team notify (email still sent).',
      );
      return false;
    }

    const text = [
      `New SSJ enquiry`,
      `${payload.name} / ${payload.company ?? 'N/A'}`,
      `${payload.country} | ${payload.email} | ${payload.phone ?? 'N/A'}`,
      `${payload.productName ?? 'General'} — ${payload.quantity}`,
      payload.message.slice(0, 300),
    ].join('\n');

    const url = new URL('https://api.callmebot.com/whatsapp.php');
    url.searchParams.set('phone', phone);
    url.searchParams.set('text', text);
    url.searchParams.set('apikey', apiKey);

    try {
      const res = await fetch(url.toString(), {
        signal: AbortSignal.timeout(12_000),
      });
      if (!res.ok) {
        this.logger.warn(`WhatsApp notify failed: HTTP ${res.status}`);
        return false;
      }
      return true;
    } catch (err) {
      this.logger.warn(
        `WhatsApp notify failed: ${(err as Error).message}`,
      );
      return false;
    }
  }
}
