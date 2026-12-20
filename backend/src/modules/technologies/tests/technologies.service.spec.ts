import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TechnologiesRepository } from '../technologies.repository';
import { TechnologiesService } from '../technologies.service';

describe('TechnologiesService', () => {
  let service: TechnologiesService;
  let repository: jest.Mocked<TechnologiesRepository>;

  const mockTech = {
    id: 'tech-1',
    name: 'NestJS',
    slug: 'nestjs',
    icon: null,
    websiteUrl: 'https://nestjs.com',
    category: 'Backend',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TechnologiesService,
        {
          provide: TechnologiesRepository,
          useValue: {
            findAll: jest.fn(),
            findById: jest.fn(),
            findBySlug: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<TechnologiesService>(TechnologiesService);
    repository = module.get(TechnologiesRepository);
  });

  it('creates a technology when slug is unique', async () => {
    repository.findBySlug.mockResolvedValue(null);
    repository.create.mockResolvedValue(mockTech);

    const result = await service.create({
      name: 'NestJS',
      slug: 'nestjs',
    });

    expect(result.name).toBe('NestJS');
  });

  it('throws ConflictException on duplicate slug', async () => {
    repository.findBySlug.mockResolvedValue(mockTech);

    await expect(
      service.create({
        name: 'NestJS',
        slug: 'nestjs',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('throws NotFoundException when updating missing technology', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(
      service.update('missing-id', { name: 'React' }),
    ).rejects.toThrow(NotFoundException);
  });
});

