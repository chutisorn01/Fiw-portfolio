import { Injectable } from '@nestjs/common';
import { Skill } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateSkillDto, UpdateSkillDto } from './dto/skill.dto';

@Injectable()
export class SkillsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Skill[]> {
    return this.prisma.skill.findMany({
      orderBy: [{ category: 'asc' }, { sortOrder: 'asc' }, { name: 'asc' }],
    });
  }

  findById(id: string): Promise<Skill | null> {
    return this.prisma.skill.findUnique({ where: { id } });
  }

  create(dto: CreateSkillDto): Promise<Skill> {
    return this.prisma.skill.create({ data: dto });
  }

  update(id: string, dto: UpdateSkillDto): Promise<Skill> {
    return this.prisma.skill.update({ where: { id }, data: dto });
  }

  delete(id: string): Promise<Skill> {
    return this.prisma.skill.delete({ where: { id } });
  }
}

