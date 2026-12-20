import { Injectable, NotFoundException } from '@nestjs/common';
import { Experience } from '@prisma/client';
import { CreateExperienceDto, UpdateExperienceDto } from './dto/experience.dto';
import { ExperienceRepository } from './experience.repository';

@Injectable()
export class ExperienceService {
  constructor(private readonly experienceRepository: ExperienceRepository) {}

  findAll(): Promise<Experience[]> {
    return this.experienceRepository.findAll();
  }

  create(dto: CreateExperienceDto): Promise<Experience> {
    return this.experienceRepository.create(dto);
  }

  async update(id: string, dto: UpdateExperienceDto): Promise<Experience> {
    const existing = await this.experienceRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Experience not found');
    }
    return this.experienceRepository.update(id, dto);
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const existing = await this.experienceRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Experience not found');
    }
    await this.experienceRepository.delete(id);
    return { deleted: true };
  }
}

