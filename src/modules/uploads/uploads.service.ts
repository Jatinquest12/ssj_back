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

@Injectable()
export class UploadsService {
  private readonly uploadRoot: string;
  private readonly maxBytes: number;

  constructor(private readonly configService: ConfigService) {
    const dir = this.configService.get<string>('UPLOAD_DIR') ?? './uploads';
    this.uploadRoot = resolve(process.cwd(), dir);
    this.maxBytes = Number(
      this.configService.get<string>('MAX_FILE_SIZE_BYTES') ?? 5 * 1024 * 1024,
    );
    mkdirSync(this.uploadRoot, { recursive: true });
  }

  getMaxBytes(): number {
    return this.maxBytes;
  }

  validateFile(file: Express.Multer.File, allowedMimes?: Set<string>): void {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    const allowed = allowedMimes ?? ALLOWED_UPLOAD_MIME_TYPES;
    const ext = extname(file.originalname).toLowerCase();
    if (!allowed.has(file.mimetype) || !ALLOWED_UPLOAD_EXTENSIONS.has(ext)) {
      throw new BadRequestException(
        `Unsupported file type (${file.mimetype}). Allowed: JPG, PNG, WEBP, PDF.`,
      );
    }
    if (file.size > this.maxBytes) {
      throw new BadRequestException(
        `File exceeds maximum size of ${Math.round(this.maxBytes / (1024 * 1024))} MB.`,
      );
    }
  }

  saveFile(
    file: Express.Multer.File,
    folder: 'products' | 'compliance' | 'general' = 'general',
    allowedMimes?: Set<string>,
  ): {
    relativePath: string;
    publicUrl: string;
    originalFilename: string;
    mimeType: string;
    fileSize: number;
  } {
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

  resolveSafePath(folder: string, filename: string): string {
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
}
