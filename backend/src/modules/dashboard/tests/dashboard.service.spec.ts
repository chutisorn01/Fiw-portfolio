import { Test, TestingModule } from '@nestjs/testing';
import { DashboardRepository } from '../dashboard.repository';
import { DashboardService } from '../dashboard.service';

describe('DashboardService', () => {
  let service: DashboardService;
  let repository: jest.Mocked<DashboardRepository>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DashboardService,
        {
          provide: DashboardRepository,
          useValue: {
            getSummary: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
    repository = module.get(DashboardRepository);
  });

  it('delegates summary retrieval to repository', async () => {
    const mockSummary = {
      stats: {
        totalProjects: 5,
        publishedProjects: 0,
        draftProjects: 5,
        categoriesCount: 5,
        technologiesCount: 0,
        totalMessages: 0,
        unreadMessages: 0,
      },
      recentProjects: [],
      recentMessages: [],
    };
    repository.getSummary.mockResolvedValue(mockSummary);

    const result = await service.getSummary();
    expect(result).toEqual(mockSummary);
  });
});

