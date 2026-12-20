import { Test, TestingModule } from '@nestjs/testing';
import { SettingsRepository } from '../settings.repository';
import { SettingsService } from '../settings.service';

describe('SettingsService', () => {
  let service: SettingsService;
  let repository: jest.Mocked<SettingsRepository>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SettingsService,
        {
          provide: SettingsRepository,
          useValue: {
            findAll: jest.fn(),
            upsertMany: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<SettingsService>(SettingsService);
    repository = module.get(SettingsRepository);
  });

  it('returns settings as a key-value map', async () => {
    repository.findAll.mockResolvedValue([
      { id: '1', key: 'defaultLanguage', value: 'th', updatedAt: new Date() },
      { id: '2', key: 'maintenanceMode', value: 'false', updatedAt: new Date() },
    ]);

    const result = await service.getAllMap();
    expect(result).toEqual({
      defaultLanguage: 'th',
      maintenanceMode: 'false',
    });
  });

  it('upserts settings and returns updated map', async () => {
    repository.upsertMany.mockResolvedValue([]);
    repository.findAll.mockResolvedValue([
      { id: '1', key: 'defaultLanguage', value: 'en', updatedAt: new Date() },
    ]);

    const result = await service.updateMany({
      items: [{ key: 'defaultLanguage', value: 'en' }],
    });

    expect(repository.upsertMany).toHaveBeenCalledWith([
      { key: 'defaultLanguage', value: 'en' },
    ]);
    expect(result).toEqual({ defaultLanguage: 'en' });
  });
});

