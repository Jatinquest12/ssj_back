var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MailService_1;
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';
let MailService = MailService_1 = class MailService {
    configService;
    logger = new Logger(MailService_1.name);
    transporter = null;
    constructor(configService) {
        this.configService = configService;
        const host = this.configService.get('SMTP_HOST');
        if (host && host.trim().length > 0) {
            const port = Number(this.configService.get('SMTP_PORT') ?? 587);
            const secure = this.configService.get('SMTP_SECURE') === 'true';
            const user = this.configService.get('SMTP_USER');
            const pass = this.configService.get('SMTP_PASS');
            this.transporter = nodemailer.createTransport({
                host,
                port,
                secure,
                auth: user ? { user, pass } : undefined,
            });
        }
    }
    async sendEnquiryNotification(payload, overrideRecipient) {
        const to = overrideRecipient ||
            this.configService.get('ENQUIRY_NOTIFY_EMAIL') ||
            this.configService.get('ADMIN_EMAIL');
        if (!this.transporter || !to) {
            this.logger.log(`SMTP not configured; enquiry from ${payload.email} (${payload.country}) saved to DB only.`);
            return false;
        }
        const from = this.configService.get('SMTP_FROM') ?? 'noreply@ssjglobal.co.in';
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
        }
        catch (err) {
            this.logger.warn(`Failed to send enquiry email notification: ${err.message}`);
            return false;
        }
    }
};
MailService = MailService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], MailService);
export { MailService };
//# sourceMappingURL=mail.service.js.map