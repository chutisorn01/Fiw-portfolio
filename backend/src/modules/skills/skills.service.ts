import { Injectable, NotFoundException } from '@nestjs/common';
import { Skill } from '@prisma/client';
import { CreateSkillDto, UpdateSkillDto } from './dto/skill.dto';
import { SkillsRepository } from './skills.repository';

@Injectable()
export class SkillsService {
  constructor(private readonly skillsRepository: SkillsRepository) {}

  findAll(): Promise<Skill[]> {
    return this.skillsRepository.findAll();
  }

  create(dto: CreateSkillDto): Promise<Skill> {
    return this.skillsRepository.create(dto);
  }

  async update(id: string, dto: UpdateSkillDto): Promise<Skill> {
    const existing = await this.skillsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Skill not found');
    }
    return this.skillsRepository.update(id, dto);
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const existing = await this.skillsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Skill not found');
    }
    await this.skillsRepository.delete(id);
    return { deleted: true };
  }
}

