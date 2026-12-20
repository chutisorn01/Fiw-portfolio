import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import {
  CategoriesRepository,
  CategoryWithCount,
} from '../categories.repository';
import { CategoriesService } from '../categories.service';

describe('CategoriesService', () => {
  let service: CategoriesService;
  let repository: jest.Mocked<CategoriesRepository>;

  const mockCategory: CategoryWithCount = {
    id: 'cat-1',
    nameTh: 'ซอฟต์แวร์บริการ',
    nameEn: 'SaaS',
    slug: 'saas',
    descriptionTh: null,
    descriptionEn: null,
    icon: null,
    sortOrder: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
    _count: { projects: 0 },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CategoriesService,
        {
          provide: CategoriesRepository,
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

    service = module.get<CategoriesService>(CategoriesService);
    repository = module.get(CategoriesRepository);
  });

  it('creates a category when slug is unique', async () => {
    repository.findBySlug.mockResolvedValue(null);
    repository.create.mockResolvedValue(mockCategory);

    const result = await service.create({
      nameTh: 'ซอฟต์แวร์บริการ',
      nameEn: 'SaaS',
      slug: 'saas',
    });

    expect(result.slug).toBe('saas');
  });

  it('throws ConflictException when creating duplicate slug', async () => {
    repository.findBySlug.mockResolvedValue(mockCategory);

    await expect(
      service.create({
        nameTh: 'ซอฟต์แวร์บริการ',
        nameEn: 'SaaS',
        slug: 'saas',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('throws ConflictException when deleting category with projects', async () => {
    repository.findById.mockResolvedValue({
      ...mockCategory,
      _count: { projects: 2 },
    });

    await expect(service.remove('cat-1')).rejects.toThrow(ConflictException);
  });

  it('throws NotFoundException when deleting missing category', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(service.remove('missing-id')).rejects.toThrow(
      NotFoundException,
    );
  });
});

