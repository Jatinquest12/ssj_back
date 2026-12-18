import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocumentsController } from './documents.controller.js';
import { DocumentsService } from './documents.service.js';
import { ComplianceDocumentEntity } from './entities/compliance-document.entity.js';
import { ComplianceDocumentTypeEntity } from './entities/compliance-document-type.entity.js';
import { ProductRequiredDocumentEntity } from './entities/product-required-document.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ComplianceDocumentEntity,
      ComplianceDocumentTypeEntity,
      ProductRequiredDocumentEntity,
    ]),
  ],
  controllers: [DocumentsController],
  providers: [DocumentsService],
  exports: [DocumentsService],
})
export class DocumentsModule {}
