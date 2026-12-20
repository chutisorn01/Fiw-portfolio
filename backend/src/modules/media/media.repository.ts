import { Injectable } from '@nestjs/common';
import { Media } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';

export type MediaWithUsage = Media & {
  _count: {
    profiles: number;
    coverProjects: number;
    galleryProjects: number;
  };
};

export interface CreateMediaRecord {
  fileName: string;
  originalName: string;
  mimeType: string;
  fileSize: number;
  storageKey: string;
  altTextTh?: string;
  altTextEn?: string;
}

@Injectable()
export class MediaRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll(search?: string): Promise<MediaWithUsage[]> {
    return this.prisma.media.findMany({
      where: search
        ? {
            OR: [
              { originalName: { contains: search, mode: 'insensitive' } },
              { altTextTh: { contains: search, mode: 'insensitive' } },
              { altTextEn: { contains: search, mode: 'insensitive' } },
            ],
          }
        : undefined,
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: {
            profiles: true,
            coverProjects: true,
            galleryProjects: true,
          },
        },
      },
    });
  }

  findByIdWithUsage(id: string): Promise<MediaWithUsage | null> {
    return this.prisma.media.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            profiles: true,
            coverProjects: true,
            galleryProjects: true,
          },
        },
      },
    });
  }

  findByStorageKey(storageKey: string): Promise<Media | null> {
    return this.prisma.media.findUnique({ where: { storageKey } });
  }

  create(data: CreateMediaRecord): Promise<Media> {
    return this.prisma.media.create({ data });
  }

  delete(id: string): Promise<Media> {
    return this.prisma.media.delete({ where: { id } });
  }
}

