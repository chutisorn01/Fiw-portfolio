import { Injectable } from '@nestjs/common';
import { Media, Profile } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

export type ProfileWithImage = Profile & {
  profileImage: Media | null;
};

@Injectable()
export class ProfileRepository {
  constructor(private readonly prisma: PrismaService) {}

  findFirst(): Promise<ProfileWithImage | null> {
    return this.prisma.profile.findFirst({
      include: { profileImage: true },
    });
  }

  updateById(id: string, dto: UpdateProfileDto): Promise<ProfileWithImage> {
    return this.prisma.profile.update({
      where: { id },
      data: dto,
      include: { profileImage: true },
    });
  }

  createDefault(dto: UpdateProfileDto): Promise<ProfileWithImage> {
    return this.prisma.profile.create({
      data: {
        fullNameTh: dto.fullNameTh ?? '',
        fullNameEn: dto.fullNameEn ?? '',
        titleTh: dto.titleTh ?? '',
        titleEn: dto.titleEn ?? '',
        bioTh: dto.bioTh ?? '',
        bioEn: dto.bioEn ?? '',
        email: dto.email ?? 'contact@portfolio.local',
        profileImageId: dto.profileImageId ?? null,
        phone: dto.phone ?? null,
        location: dto.location ?? null,
        githubUrl: dto.githubUrl ?? null,
        linkedinUrl: dto.linkedinUrl ?? null,
        facebookUrl: dto.facebookUrl ?? null,
        resumeUrl: dto.resumeUrl ?? null,
      },
      include: { profileImage: true },
    });
  }
}

