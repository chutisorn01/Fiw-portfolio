import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ProjectStatus, ProjectVisibility } from '@prisma/client';
import { ProjectFull, ProjectsRepository } from '../projects.repository';
import { ProjectsService } from '../projects.service';

describe('ProjectsService', () => {
  let service: ProjectsService;
  let repository: jest.Mocked<ProjectsRepository>;

  const mockProject: ProjectFull = {
    id: 'proj-1',
    nameTh: 'Smart Farm',
    nameEn: 'Smart Farm',
    slug: 'smart-farm',
    shortDescriptionTh: 'TH',
    shortDescriptionEn: 'EN',
    overviewTh: null,
    overviewEn: null,
    problemTh: null,
    problemEn: null,
    solutionTh: null,
    solutionEn: null,
    objectivesTh: null,
    objectivesEn: null,
    responsibilitiesTh: null,
    responsibilitiesEn: null,
    coverImageId: null,
    categoryId: 'cat-1',
    liveUrl: 'https://smart-farm.next-th.com',
    githubUrl: null,
    status: ProjectStatus.COMPLETED,
    visibility: ProjectVisibility.PUBLISHED,
    isFeatured: true,
    sortOrder: 1,
    publishedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
    category: {
      id: 'cat-1',
      nameTh: 'เกษตร',
      nameEn: 'Agriculture',
      slug: 'agriculture',
      descriptionTh: null,
      descriptionEn: null,
      icon: null,
      sortOrder: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    coverImage: null,
    features: [],
    gallery: [],
    technologies: [],
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProjectsService,
        {
          provide: ProjectsRepository,
          useValue: {
            findMany: jest.fn(),
            findById: jest.fn(),
            findBySlug: jest.fn(),
            findRelated: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            updateVisibility: jest.fn(),
            updateFeatured: jest.fn(),
            reorder: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ProjectsService>(ProjectsService);
    repository = module.get(ProjectsRepository);
  });

  it('returns paginated public projects', async () => {
    repository.findMany.mockResolvedValue({ items: [mockProject], total: 1 });

    const result = await service.findPublic({ page: 1, limit: 12 });
    expect(result.items).toHaveLength(1);
    expect(result.meta).toEqual({
      total: 1,
      page: 1,
      limit: 12,
      totalPages: 1,
    });
  });

  it('throws NotFoundException for draft project on public slug lookup', async () => {
    repository.findBySlug.mockResolvedValue({
      ...mockProject,
      visibility: ProjectVisibility.DRAFT,
    });

    await expect(service.findPublicBySlug('smart-farm')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('throws ConflictException when creating project with duplicate slug', async () => {
    repository.findBySlug.mockResolvedValue(mockProject);

    await expect(
      service.create({
        nameTh: 'Smart Farm',
        nameEn: 'Smart Farm',
        slug: 'smart-farm',
        shortDescriptionTh: 'TH',
        shortDescriptionEn: 'EN',
        categoryId: 'cat-1',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('publishes a draft project and sets publishedAt', async () => {
    repository.findById.mockResolvedValue({
      ...mockProject,
      visibility: ProjectVisibility.DRAFT,
      publishedAt: null,
    });
    repository.updateVisibility.mockResolvedValue(mockProject);

    const result = await service.publish('proj-1', {
      visibility: ProjectVisibility.PUBLISHED,
    });

    expect(repository.updateVisibility).toHaveBeenCalledWith(
      'proj-1',
      ProjectVisibility.PUBLISHED,
      expect.any(Date),
    );
    expect(result.visibility).toBe(ProjectVisibility.PUBLISHED);
  });
});

