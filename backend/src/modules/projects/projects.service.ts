import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ProjectVisibility } from '@prisma/client';
import { CreateProjectDto } from './dto/create-project.dto';
import {
  FeatureProjectDto,
  PublishProjectDto,
  ReorderProjectsDto,
} from './dto/project-actions.dto';
import { QueryProjectDto } from './dto/query-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectFull, ProjectsRepository } from './projects.repository';

@Injectable()
export class ProjectsService {
  constructor(private readonly projectsRepository: ProjectsRepository) {}

  async findPublic(query: QueryProjectDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 12;
    const { items, total } = await this.projectsRepository.findMany(
      query,
      true,
    );
    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  }

  async findPublicBySlug(slug: string): Promise<{
    project: ProjectFull;
    relatedProjects: ProjectFull[];
  }> {
    const project = await this.projectsRepository.findBySlug(slug);
    if (!project || project.visibility !== ProjectVisibility.PUBLISHED) {
      throw new NotFoundException('Project not found');
    }

    const relatedProjects = await this.projectsRepository.findRelated(
      project.id,
      project.categoryId,
    );

    return { project, relatedProjects };
  }

  async findAdmin(query: QueryProjectDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 12;
    const { items, total } = await this.projectsRepository.findMany(
      query,
      false,
    );
    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  }

  async findAdminById(id: string): Promise<ProjectFull> {
    const project = await this.projectsRepository.findById(id);
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    return project;
  }

  async create(dto: CreateProjectDto): Promise<ProjectFull> {
    const existing = await this.projectsRepository.findBySlug(dto.slug);
    if (existing) {
      throw new ConflictException(`Project slug "${dto.slug}" already exists`);
    }
    return this.projectsRepository.create(dto);
  }

  async update(id: string, dto: UpdateProjectDto): Promise<ProjectFull> {
    const existing = await this.projectsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Project not found');
    }

    if (dto.slug && dto.slug !== existing.slug) {
      const duplicate = await this.projectsRepository.findBySlug(dto.slug);
      if (duplicate) {
        throw new ConflictException(
          `Project slug "${dto.slug}" already exists`,
        );
      }
    }

    return this.projectsRepository.update(id, dto);
  }

  async publish(id: string, dto: PublishProjectDto): Promise<ProjectFull> {
    const existing = await this.projectsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Project not found');
    }

    const publishedAt =
      dto.visibility === ProjectVisibility.PUBLISHED
        ? existing.publishedAt ?? new Date()
        : existing.publishedAt;

    return this.projectsRepository.updateVisibility(
      id,
      dto.visibility,
      publishedAt,
    );
  }

  async feature(id: string, dto: FeatureProjectDto): Promise<ProjectFull> {
    const existing = await this.projectsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Project not found');
    }
    return this.projectsRepository.updateFeatured(id, dto.isFeatured);
  }

  async reorder(dto: ReorderProjectsDto): Promise<{ reordered: boolean }> {
    await this.projectsRepository.reorder(dto.items);
    return { reordered: true };
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const existing = await this.projectsRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Project not found');
    }
    await this.projectsRepository.delete(id);
    return { deleted: true };
  }
}

