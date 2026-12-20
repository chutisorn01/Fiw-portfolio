import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfileRepository, ProfileWithImage } from './profile.repository';

@Injectable()
export class ProfileService {
  constructor(private readonly profileRepository: ProfileRepository) {}

  async getProfile(): Promise<ProfileWithImage> {
    const profile = await this.profileRepository.findFirst();
    if (!profile) {
      throw new NotFoundException('Profile not found');
    }
    return profile;
  }

  async updateProfile(dto: UpdateProfileDto): Promise<ProfileWithImage> {
    const existing = await this.profileRepository.findFirst();
    if (!existing) {
      return this.profileRepository.createDefault(dto);
    }
    return this.profileRepository.updateById(existing.id, dto);
  }
}

