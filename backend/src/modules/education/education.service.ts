import { Injectable, NotFoundException } from '@nestjs/common';
import { Education } from '@prisma/client';
import { CreateEducationDto, UpdateEducationDto } from './dto/education.dto';
import { EducationRepository } from './education.repository';

@Injectable()
export class EducationService {
  constructor(private readonly educationRepository: EducationRepository) {}

  findAll(): Promise<Education[]> {
    return this.educationRepository.findAll();
  }

  create(dto: CreateEducationDto): Promise<Education> {
    return this.educationRepository.create(dto);
  }

  async update(id: string, dto: UpdateEducationDto): Promise<Education> {
    const existing = await this.educationRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Education record not found');
    }
    return this.educationRepository.update(id, dto);
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const existing = await this.educationRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Education record not found');
    }
    await this.educationRepository.delete(id);
    return { deleted: true };
  }
}

