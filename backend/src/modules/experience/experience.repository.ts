import { Injectable } from '@nestjs/common';
import { Experience } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateExperienceDto, UpdateExperienceDto } from './dto/experience.dto';

@Injectable()
export class ExperienceRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Experience[]> {
    return this.prisma.experience.findMany({
      orderBy: [{ sortOrder: 'asc' }, { startDate: 'desc' }],
    });
  }

  findById(id: string): Promise<Experience | null> {
    return this.prisma.experience.findUnique({ where: { id } });
  }

  create(dto: CreateExperienceDto): Promise<Experience> {
    return this.prisma.experience.create({
      data: {
        ...dto,
        startDate: new Date(dto.startDate),
        endDate: dto.endDate ? new Date(dto.endDate) : null,
      },
    });
  }

  update(id: string, dto: UpdateExperienceDto): Promise<Experience> {
    return this.prisma.experience.update({
      where: { id },
      data: {
        ...dto,
        ...(dto.startDate ? { startDate: new Date(dto.startDate) } : {}),
        ...(dto.endDate !== undefined
          ? { endDate: dto.endDate ? new Date(dto.endDate) : null }
          : {}),
      },
    });
  }

  delete(id: string): Promise<Experience> {
    return this.prisma.experience.delete({ where: { id } });
  }
}

