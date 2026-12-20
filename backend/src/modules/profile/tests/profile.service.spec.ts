import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ProfileRepository, ProfileWithImage } from '../profile.repository';
import { ProfileService } from '../profile.service';

describe('ProfileService', () => {
  let service: ProfileService;
  let repository: jest.Mocked<ProfileRepository>;

  const mockProfile: ProfileWithImage = {
    id: 'profile-1',
    fullNameTh: 'ทดสอบ',
    fullNameEn: 'Test Dev',
    titleTh: 'นักพัฒนา',
    titleEn: 'Developer',
    bioTh: 'Bio TH',
    bioEn: 'Bio EN',
    profileImageId: null,
    profileImage: null,
    email: 'dev@portfolio.local',
    phone: null,
    location: null,
    githubUrl: null,
    linkedinUrl: null,
    facebookUrl: null,
    resumeUrl: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProfileService,
        {
          provide: ProfileRepository,
          useValue: {
            findFirst: jest.fn(),
            updateById: jest.fn(),
            createDefault: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ProfileService>(ProfileService);
    repository = module.get(ProfileRepository);
  });

  it('returns existing profile', async () => {
    repository.findFirst.mockResolvedValue(mockProfile);

    const result = await service.getProfile();
    expect(result.email).toBe('dev@portfolio.local');
  });

  it('throws NotFoundException when profile is missing', async () => {
    repository.findFirst.mockResolvedValue(null);

    await expect(service.getProfile()).rejects.toThrow(NotFoundException);
  });

  it('updates existing profile', async () => {
    repository.findFirst.mockResolvedValue(mockProfile);
    repository.updateById.mockResolvedValue({
      ...mockProfile,
      titleEn: 'Senior Developer',
    });

    const result = await service.updateProfile({ titleEn: 'Senior Developer' });
    expect(repository.updateById).toHaveBeenCalledWith('profile-1', {
      titleEn: 'Senior Developer',
    });
    expect(result.titleEn).toBe('Senior Developer');
  });
});

