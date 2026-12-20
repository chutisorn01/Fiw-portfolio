import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { EducationRepository } from '../education.repository';
import { EducationService } from '../education.service';

describe('EducationService', () => {
  let service: EducationService;
  let repository: jest.Mocked<EducationRepository>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EducationService,
        {
          provide: EducationRepository,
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

    service = module.get<EducationService>(EducationService);
    repository = module.get(EducationRepository);
  });

  it('throws NotFoundException when deleting missing education record', async () => {
    repository.findById.mockResolvedValue(null);
    await expect(service.remove('missing')).rejects.toThrow(NotFoundException);
  });
});

