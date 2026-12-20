import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { SkillsRepository } from '../skills.repository';
import { SkillsService } from '../skills.service';

describe('SkillsService', () => {
  let service: SkillsService;
  let repository: jest.Mocked<SkillsRepository>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SkillsService,
        {
          provide: SkillsRepository,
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

    service = module.get<SkillsService>(SkillsService);
    repository = module.get(SkillsRepository);
  });

  it('throws NotFoundException when updating missing skill', async () => {
    repository.findById.mockResolvedValue(null);
    await expect(
      service.update('missing-id', { name: 'React' }),
    ).rejects.toThrow(NotFoundException);
  });

  it('deletes an existing skill', async () => {
    repository.findById.mockResolvedValue({
      id: 'skill-1',
      name: 'TypeScript',
      category: 'Frontend',
      proficiency: 90,
      sortOrder: 1,
    });
    repository.delete.mockResolvedValue({
      id: 'skill-1',
      name: 'TypeScript',
      category: 'Frontend',
      proficiency: 90,
      sortOrder: 1,
    });

    const result = await service.remove('skill-1');
    expect(result).toEqual({ deleted: true });
  });
});

