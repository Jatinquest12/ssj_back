var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
export const ALLOWED_UPLOAD_MIME_TYPES = new Set([
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/pdf',
]);
export const ALLOWED_UPLOAD_EXTENSIONS = new Set([
    '.jpg',
    '.jpeg',
    '.png',
    '.webp',
    '.pdf',
]);
let UploadsService = class UploadsService {
    configService;
    uploadRoot;
    maxBytes;
    constructor(configService) {
        this.configService = configService;
        const dir = this.configService.get('UPLOAD_DIR') ?? './uploads';
        this.uploadRoot = resolve(process.cwd(), dir);
        this.maxBytes = Number(this.configService.get('MAX_FILE_SIZE_BYTES') ?? 5 * 1024 * 1024);
        mkdirSync(this.uploadRoot, { recursive: true });
    }
    getMaxBytes() {
        return this.maxBytes;
    }
    validateFile(file, allowedMimes) {
        if (!file) {
            throw new BadRequestException('No file uploaded');
        }
        const allowed = allowedMimes ?? ALLOWED_UPLOAD_MIME_TYPES;
        const ext = extname(file.originalname).toLowerCase();
        if (!allowed.has(file.mimetype) || !ALLOWED_UPLOAD_EXTENSIONS.has(ext)) {
            throw new BadRequestException(`Unsupported file type (${file.mimetype}). Allowed: JPG, PNG, WEBP, PDF.`);
        }
        if (file.size > this.maxBytes) {
            throw new BadRequestException(`File exceeds maximum size of ${Math.round(this.maxBytes / (1024 * 1024))} MB.`);
        }
    }
    saveFile(file, folder = 'general', allowedMimes) {
        this.validateFile(file, allowedMimes);
        const ext = extname(file.originalname).toLowerCase();
        const targetDir = resolve(this.uploadRoot, folder);
        mkdirSync(targetDir, { recursive: true });
        const filename = `${Date.now()}-${randomUUID()}${ext}`;
        const fullPath = resolve(targetDir, filename);
        writeFileSync(fullPath, file.buffer);
        const relativePath = `${folder}/${filename}`;
        return {
            relativePath,
            publicUrl: `/api/v1/uploads/${relativePath}`,
            originalFilename: file.originalname,
            mimeType: file.mimetype,
            fileSize: file.size,
        };
    }
    resolveSafePath(folder, filename) {
        const allowedFolders = new Set(['products', 'compliance', 'general']);
        if (!allowedFolders.has(folder)) {
            throw new BadRequestException('Invalid upload folder');
        }
        const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '');
        if (safeName !== filename || filename.includes('..')) {
            throw new BadRequestException('Invalid filename');
        }
        const fullPath = resolve(this.uploadRoot, folder, safeName);
        const expectedPrefix = resolve(this.uploadRoot, folder) + sep;
        if (!fullPath.startsWith(expectedPrefix) || !existsSync(fullPath)) {
            throw new BadRequestException('File not found');
        }
        return fullPath;
    }
};
UploadsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], UploadsService);
export { UploadsService };
//# sourceMappingURL=uploads.service.js.map