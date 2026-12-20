import { Injectable } from '@nestjs/common';
import { Education } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateEducationDto, UpdateEducationDto } from './dto/education.dto';

@Injectable()
export class EducationRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Education[]> {
    return this.prisma.education.findMany({
      orderBy: { startDate: 'desc' },
    });
  }

  findById(id: string): Promise<Education | null> {
    return this.prisma.education.findUnique({ where: { id } });
  }

  create(dto: CreateEducationDto): Promise<Education> {
    return this.prisma.education.create({
      data: {
        ...dto,
        startDate: new Date(dto.startDate),
        endDate: dto.endDate ? new Date(dto.endDate) : null,
      },
    });
  }

  update(id: string, dto: UpdateEducationDto): Promise<Education> {
    return this.prisma.education.update({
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

  delete(id: string): Promise<Education> {
    return this.prisma.education.delete({ where: { id } });
  }
}

