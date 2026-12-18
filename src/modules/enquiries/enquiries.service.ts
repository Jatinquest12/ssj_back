import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EnquiryStatus, OrderType } from '../../common/enums/domain.enums.js';
import type { AuthUser } from '../../common/types/auth-user.type.js';
import { AuditService } from '../audit/audit.service.js';
import { BuyerEntity } from '../buyers/entities/buyer.entity.js';
import { MailService } from '../mail/mail.service.js';
import { OrdersService } from '../orders/orders.service.js';
import { ProductEntity } from '../products/entities/product.entity.js';
import { SettingsService } from '../settings/settings.service.js';
import {
  ConvertEnquiryToOrderDto,
  CreateEnquiryDto,
  EnquiryQueryDto,
  UpdateEnquiryDto,
} from './dto/enquiry.dto.js';
import { EnquiryEntity } from './entities/enquiry.entity.js';

@Injectable()
export class EnquiriesService {
  constructor(
    @InjectRepository(EnquiryEntity)
    private readonly enquiryRepo: Repository<EnquiryEntity>,
    @InjectRepository(ProductEntity)
    private readonly productRepo: Repository<ProductEntity>,
    @InjectRepository(BuyerEntity)
    private readonly buyerRepo: Repository<BuyerEntity>,
    private readonly ordersService: OrdersService,
    private readonly mailService: MailService,
    private readonly settingsService: SettingsService,
    private readonly auditService: AuditService,
  ) {}

  async submitPublic(dto: CreateEnquiryDto, ipAddress?: string) {
    // Honeypot check: bots filling hidden "website" field get silently ignored
    if (dto.website && dto.website.trim().length > 0) {
      return {
        accepted: true,
        id: null,
        message: 'Thank you for your enquiry.',
      };
    }

    let productNameSnapshot = dto.productName?.trim() || null;
    let resolvedProductId: string | null = null;
    if (dto.productId) {
      const product = await this.productRepo.findOne({
        where: { id: dto.productId },
      });
      if (product) {
        resolvedProductId = product.id;
        productNameSnapshot = product.name;
      }
    }

    const saved = await this.enquiryRepo.save(
      this.enquiryRepo.create({
        name: dto.name.trim(),
        company: dto.company.trim(),
        country: dto.country.trim(),
        email: dto.email.trim().toLowerCase(),
        phone: dto.phone.trim(),
        productId: resolvedProductId,
        productNameSnapshot,
        quantity: dto.quantity.trim(),
        message: dto.message.trim(),
        status: EnquiryStatus.NEW,
        ipAddress: ipAddress ?? null,
      }),
    );

    const settings = await this.settingsService.getOrCreate();
    const mailPayload = {
      name: saved.name,
      company: saved.company,
      country: saved.country,
      email: saved.email,
      phone: saved.phone,
      productName: saved.productNameSnapshot,
      quantity: saved.quantity,
      message: saved.message,
    };

    // Do not block the HTTP response on SMTP / WhatsApp — can hang on Render.
    void Promise.allSettled([
      this.mailService.sendEnquiryNotification(
        mailPayload,
        settings.email,
        settings.whatsappNumber,
      ),
      this.mailService.sendEnquiryThankYou(mailPayload),
      this.mailService.sendWhatsappTeamNotify(
        mailPayload,
        settings.whatsappNumber,
      ),
    ]);

    const waDigits = (settings.whatsappNumber ?? '919737440009').replace(
      /\D/g,
      '',
    );
    const waText = [
      `Hello SSJ GLOBAL LLP, I just submitted a trade enquiry.`,
      `Name: ${saved.name}`,
      `Company: ${saved.company}`,
      `Country: ${saved.country}`,
      `Email: ${saved.email}`,
      `Phone: ${saved.phone}`,
      `Product: ${saved.productNameSnapshot ?? 'General'}`,
      `Quantity: ${saved.quantity}`,
      `Details: ${saved.message}`,
    ].join('\n');

    return {
      accepted: true,
      id: saved.id,
      message:
        'Thank you. Your trade enquiry has been recorded and our team will respond shortly.',
      whatsappUrl: `https://wa.me/${waDigits}?text=${encodeURIComponent(waText)}`,
    };
  }

  async findAll(query: EnquiryQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const qb = this.enquiryRepo
      .createQueryBuilder('enq')
      .leftJoinAndSelect('enq.product', 'product')
      .leftJoinAndSelect('enq.convertedOrder', 'convertedOrder')
      .orderBy('enq.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (query.status) {
      qb.andWhere('enq.status = :status', { status: query.status });
    }
    if (query.search) {
      qb.andWhere(
        '(enq.name ILIKE :q OR enq.company ILIKE :q OR enq.country ILIKE :q OR enq.email ILIKE :q OR enq.productNameSnapshot ILIKE :q)',
        { q: `%${query.search}%` },
      );
    }

    const [items, total] = await qb.getManyAndCount();
    return { items, total, page, limit };
  }

  async update(id: string, dto: UpdateEnquiryDto, actor: AuthUser) {
    const enq = await this.enquiryRepo.findOne({ where: { id } });
    if (!enq) throw new NotFoundException('Enquiry not found');

    if (dto.status !== undefined) enq.status = dto.status;
    if (dto.internalNotes !== undefined) {
      enq.internalNotes = dto.internalNotes?.trim() || null;
    }

    const saved = await this.enquiryRepo.save(enq);
    await this.auditService.record({
      actorId: actor.id,
      actorEmail: actor.email,
      action: 'ENQUIRY_UPDATED',
      entityType: 'ENQUIRY',
      entityId: saved.id,
      afterData: { status: saved.status },
    });
    return saved;
  }

  async convertToOrder(
    id: string,
    dto: ConvertEnquiryToOrderDto,
    actor: AuthUser,
  ) {
    const enq = await this.enquiryRepo.findOne({ where: { id } });
    if (!enq) throw new NotFoundException('Enquiry not found');
    if (enq.convertedOrderId) {
      throw new BadRequestException(
        'This enquiry has already been converted to an order',
      );
    }

    let buyerId = dto.buyerId;
    if (!buyerId && (dto.orderType ?? OrderType.EXPORT) === OrderType.EXPORT) {
      let buyer = await this.buyerRepo.findOne({ where: { email: enq.email } });
      if (!buyer) {
        buyer = await this.buyerRepo.save(
          this.buyerRepo.create({
            companyName: enq.company || enq.name,
            contactPerson: enq.name,
            email: enq.email,
            phone: enq.phone,
            country: enq.country,
            notes: `Auto-created from Enquiry ${enq.id}`,
          }),
        );
      }
      buyerId = buyer.id;
    }

    const order = await this.ordersService.create(
      {
        orderType: dto.orderType ?? OrderType.EXPORT,
        buyerId,
        warehouseId: dto.warehouseId,
        notes:
          dto.notes ??
          `Converted from Enquiry by ${enq.name} (${enq.country}): ${enq.message}`,
        items: [
          {
            productId: dto.productId,
            quantity: dto.quantity,
            unitPrice: dto.unitPrice ?? 0,
          },
        ],
        shipment: {
          destinationCountry: enq.country,
        },
      },
      actor,
      enq.id,
    );

    enq.status = EnquiryStatus.CONVERTED;
    enq.convertedOrderId = order.id;
    await this.enquiryRepo.save(enq);

    return { enquiry: enq, order };
  }
}
