import { ConfigService } from '@nestjs/config';
export declare const ALLOWED_UPLOAD_MIME_TYPES: Set<string>;
export declare const ALLOWED_UPLOAD_EXTENSIONS: Set<string>;
export declare class UploadsService {
    private readonly configService;
    private readonly uploadRoot;
    private readonly maxBytes;
    constructor(configService: ConfigService);
    getMaxBytes(): number;
    validateFile(file: Express.Multer.File, allowedMimes?: Set<string>): void;
    saveFile(file: Express.Multer.File, folder?: 'products' | 'compliance' | 'general', allowedMimes?: Set<string>): {
        relativePath: string;
        publicUrl: string;
        originalFilename: string;
        mimeType: string;
        fileSize: number;
    };
    resolveSafePath(folder: string, filename: string): string;
}
