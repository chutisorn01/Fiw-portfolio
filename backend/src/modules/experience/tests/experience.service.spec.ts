import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ExperienceRepository } from '../experience.repository';
import { ExperienceService } from '../experience.service';

describe('ExperienceService', () => {
  let service: ExperienceService;
  let repository: jest.Mocked<ExperienceRepository>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExperienceService,
        {
          provide: ExperienceRepository,
          useValue: {
            findAll: jest.fn(),
            findById: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ExperienceService>(ExperienceService);
    repository = module.get(ExperienceRepository);
  });

  it('throws NotFoundException when updating missing experience', async () => {
    repository.findById.mockResolvedValue(null);
    await expect(
      service.update('missing', { organization: 'New Org' }),
    ).rejects.toThrow(NotFoundException);
  });
});

