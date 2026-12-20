import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Media } from '@prisma/client';
import { randomUUID } from 'crypto';
import { promises as fs } from 'fs';
import * as path from 'path';
import { AppConfig } from '../../config/env.config';
import { UploadMediaDto } from './dto/upload-media.dto';
import { MediaRepository, MediaWithUsage } from './media.repository';

export interface UploadedFilePayload {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

const ALLOWED_MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/avif': '.avif',
};

@Injectable()
export class MediaService {
  private readonly uploadDir: string;
  private readonly maxFileSizeBytes: number;

  constructor(
    private readonly mediaRepository: MediaRepository,
    configService: ConfigService,
  ) {
    const appCfg = configService.get<AppConfig>('app');
    this.uploadDir = path.resolve(appCfg?.uploadDir ?? './uploads');
    const maxMb = appCfg?.maxFileSizeMb ?? 5;
    this.maxFileSizeBytes = maxMb * 1024 * 1024;
  }

  findAll(search?: string): Promise<MediaWithUsage[]> {
    return this.mediaRepository.findAll(search);
  }

  async upload(
    file: UploadedFilePayload | undefined,
    dto: UploadMediaDto,
  ): Promise<Media> {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    const extension = ALLOWED_MIME_EXTENSIONS[file.mimetype];
    if (!extension) {
      throw new BadRequestException(
        'Unsupported file type. Allowed: JPEG, PNG, WebP, AVIF',
      );
    }

    if (file.size <= 0 || file.size > this.maxFileSizeBytes) {
      throw new BadRequestException(
        `File size must be between 1 byte and ${Math.round(this.maxFileSizeBytes / (1024 * 1024))}MB`,
      );
    }

    const randomizedName = `${randomUUID()}${extension}`;
    await fs.mkdir(this.uploadDir, { recursive: true });
    const targetPath = path.join(this.uploadDir, randomizedName);
    await fs.writeFile(targetPath, file.buffer);

    return this.mediaRepository.create({
      fileName: randomizedName,
      originalName: path.basename(file.originalname),
      mimeType: file.mimetype,
      fileSize: file.size,
      storageKey: randomizedName,
      altTextTh: dto.altTextTh,
      altTextEn: dto.altTextEn,
    });
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const media = await this.mediaRepository.findByIdWithUsage(id);
    if (!media) {
      throw new NotFoundException('Media not found');
    }

    const usageCount =
      media._count.profiles +
      media._count.coverProjects +
      media._count.galleryProjects;

    if (usageCount > 0) {
      throw new ConflictException(
        'Cannot delete media that is currently used by a profile or project',
      );
    }

    const safeFileName = path.basename(media.storageKey);
    const filePath = path.join(this.uploadDir, safeFileName);
    await fs.unlink(filePath).catch(() => undefined);

    await this.mediaRepository.delete(id);
    return { deleted: true };
  }

  async getFilePath(storageKey: string): Promise<{ filePath: string; mimeType: string }> {
    const safeKey = path.basename(storageKey);
    const media = await this.mediaRepository.findByStorageKey(safeKey);
    if (!media) {
      throw new NotFoundException('Media file not found');
    }
    return {
      filePath: path.join(this.uploadDir, safeKey),
      mimeType: media.mimeType,
    };
  }
}

