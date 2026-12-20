import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Category } from '@prisma/client';
import {
  CategoriesRepository,
  CategoryWithCount,
} from './categories.repository';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly categoriesRepository: CategoriesRepository) {}

  findAll(): Promise<CategoryWithCount[]> {
    return this.categoriesRepository.findAll();
  }

  async create(dto: CreateCategoryDto): Promise<Category> {
    const existing = await this.categoriesRepository.findBySlug(dto.slug);
    if (existing) {
      throw new ConflictException(`Category slug "${dto.slug}" already exists`);
    }
    return this.categoriesRepository.create(dto);
  }

  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const existing = await this.categoriesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Category not found');
    }

    if (dto.slug && dto.slug !== existing.slug) {
      const duplicate = await this.categoriesRepository.findBySlug(dto.slug);
      if (duplicate) {
        throw new ConflictException(
          `Category slug "${dto.slug}" already exists`,
        );
      }
    }

    return this.categoriesRepository.update(id, dto);
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const existing = await this.categoriesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Category not found');
    }

    if (existing._count.projects > 0) {
      throw new ConflictException(
        'Cannot delete category that is currently used by existing projects',
      );
    }

    await this.categoriesRepository.delete(id);
    return { deleted: true };
  }
}

