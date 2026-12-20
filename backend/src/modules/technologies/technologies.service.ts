import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Technology } from '@prisma/client';
import { CreateTechnologyDto } from './dto/create-technology.dto';
import { UpdateTechnologyDto } from './dto/update-technology.dto';
import { TechnologiesRepository } from './technologies.repository';

@Injectable()
export class TechnologiesService {
  constructor(
    private readonly technologiesRepository: TechnologiesRepository,
  ) {}

  findAll(): Promise<Technology[]> {
    return this.technologiesRepository.findAll();
  }

  async create(dto: CreateTechnologyDto): Promise<Technology> {
    const existing = await this.technologiesRepository.findBySlug(dto.slug);
    if (existing) {
      throw new ConflictException(
        `Technology slug "${dto.slug}" already exists`,
      );
    }
    return this.technologiesRepository.create(dto);
  }

  async update(id: string, dto: UpdateTechnologyDto): Promise<Technology> {
    const existing = await this.technologiesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Technology not found');
    }

    if (dto.slug && dto.slug !== existing.slug) {
      const duplicate = await this.technologiesRepository.findBySlug(dto.slug);
      if (duplicate) {
        throw new ConflictException(
          `Technology slug "${dto.slug}" already exists`,
        );
      }
    }

    return this.technologiesRepository.update(id, dto);
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const existing = await this.technologiesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Technology not found');
    }

    await this.technologiesRepository.delete(id);
    return { deleted: true };
  }
}

