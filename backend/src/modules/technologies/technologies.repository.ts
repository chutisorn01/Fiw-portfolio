import { Injectable } from '@nestjs/common';
import { Technology } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateTechnologyDto } from './dto/create-technology.dto';
import { UpdateTechnologyDto } from './dto/update-technology.dto';

@Injectable()
export class TechnologiesRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Technology[]> {
    return this.prisma.technology.findMany({
      orderBy: [{ name: 'asc' }],
    });
  }

  findById(id: string): Promise<Technology | null> {
    return this.prisma.technology.findUnique({ where: { id } });
  }

  findBySlug(slug: string): Promise<Technology | null> {
    return this.prisma.technology.findUnique({ where: { slug } });
  }

  create(dto: CreateTechnologyDto): Promise<Technology> {
    return this.prisma.technology.create({ data: dto });
  }

  update(id: string, dto: UpdateTechnologyDto): Promise<Technology> {
    return this.prisma.technology.update({ where: { id }, data: dto });
  }

  delete(id: string): Promise<Technology> {
    return this.prisma.technology.delete({ where: { id } });
  }
}

