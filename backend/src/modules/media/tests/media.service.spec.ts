import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import * as os from 'os';
import * as path from 'path';
import { MediaRepository, MediaWithUsage } from '../media.repository';
import { MediaService } from '../media.service';

describe('MediaService', () => {
  let service: MediaService;
  let repository: jest.Mocked<MediaRepository>;

  const tempUploadDir = path.join(os.tmpdir(), 'portfolio-media-test');

  const mockMedia: MediaWithUsage = {
    id: 'media-1',
    fileName: 'abc.webp',
    originalName: 'photo.webp',
    mimeType: 'image/webp',
    fileSize: 1024,
    storageKey: 'abc.webp',
    altTextTh: null,
    altTextEn: null,
    createdAt: new Date(),
    _count: {
      profiles: 0,
      coverProjects: 0,
      galleryProjects: 0,
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MediaService,
        {
          provide: MediaRepository,
          useValue: {
            findAll: jest.fn(),
            findByIdWithUsage: jest.fn(),
            findByStorageKey: jest.fn(),
            create: jest.fn(),
            delete: jest.fn(),
          },
        },
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn().mockReturnValue({
              uploadDir: tempUploadDir,
              maxFileSizeMb: 5,
            }),
          },
        },
      ],
    }).compile();

    service = module.get<MediaService>(MediaService);
    repository = module.get(MediaRepository);
  });

  it('rejects missing file on upload', async () => {
    await expect(service.upload(undefined, {})).rejects.toThrow(
      BadRequestException,
    );
  });

  it('rejects disallowed MIME types', async () => {
    await expect(
      service.upload(
        {
          originalname: 'script.svg',
          mimetype: 'image/svg+xml',
          size: 100,
          buffer: Buffer.from('<svg></svg>'),
        },
        {},
      ),
    ).rejects.toThrow(BadRequestException);
  });

  it('uploads valid WebP image with randomized filename', async () => {
    repository.create.mockResolvedValue(mockMedia);

    const result = await service.upload(
      {
        originalname: 'photo.webp',
        mimetype: 'image/webp',
        size: 12,
        buffer: Buffer.from('webp-bytes-1'),
      },
      { altTextEn: 'Cover' },
    );

    expect(repository.create).toHaveBeenCalledTimes(1);
    expect(result.mimeType).toBe('image/webp');
  });

  it('prevents deleting media that is currently in use', async () => {
    repository.findByIdWithUsage.mockResolvedValue({
      ...mockMedia,
      _count: {
        profiles: 0,
        coverProjects: 1,
        galleryProjects: 0,
      },
    });

    await expect(service.remove('media-1')).rejects.toThrow(ConflictException);
  });

  it('throws NotFoundException when deleting non-existent media', async () => {
    repository.findByIdWithUsage.mockResolvedValue(null);

    await expect(service.remove('missing')).rejects.toThrow(NotFoundException);
  });
});

