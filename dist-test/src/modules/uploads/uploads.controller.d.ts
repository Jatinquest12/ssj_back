import type { Response } from 'express';
import { UploadsService } from './uploads.service.js';
export declare class UploadsController {
    private readonly uploadsService;
    constructor(uploadsService: UploadsService);
    uploadProductImage(file: Express.Multer.File): {
        relativePath: string;
        publicUrl: string;
        originalFilename: string;
        mimeType: string;
        fileSize: number;
    };
    serveFile(folder: string, filename: string, res: Response): void;
}
