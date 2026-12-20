import { Injectable } from '@nestjs/common';
import { Prisma, ProjectVisibility } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { ReorderProjectItemDto } from './dto/project-actions.dto';
import { QueryProjectDto } from './dto/query-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

const PROJECT_INCLUDE = {
  category: true,
  coverImage: true,
  features: {
    orderBy: { sortOrder: 'asc' as const },
  },
  gallery: {
    orderBy: { sortOrder: 'asc' as const },
    include: { media: true },
  },
  technologies: {
    include: { technology: true },
  },
} satisfies Prisma.ProjectInclude;

export type ProjectFull = Prisma.ProjectGetPayload<{
  include: typeof PROJECT_INCLUDE;
}>;

@Injectable()
export class ProjectsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findMany(
    query: QueryProjectDto,
    onlyPublished: boolean,
  ): Promise<{ items: ProjectFull[]; total: number }> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 12;
    const skip = (page - 1) * limit;

    const where: Prisma.ProjectWhereInput = {
      ...(onlyPublished
        ? { visibility: ProjectVisibility.PUBLISHED }
        : query.visibility
          ? { visibility: query.visibility }
          : {}),
      ...(query.status ? { status: query.status } : {}),
      ...(query.categoryId ? { categoryId: query.categoryId } : {}),
      ...(query.categorySlug
        ? { category: { slug: query.categorySlug } }
        : {}),
      ...(query.technologySlug
        ? {
            technologies: {
              some: { technology: { slug: query.technologySlug } },
            },
          }
        : {}),
      ...(query.featured !== undefined ? { isFeatured: query.featured } : {}),
      ...(query.q
        ? {
            OR: [
              { nameTh: { contains: query.q, mode: 'insensitive' } },
              { nameEn: { contains: query.q, mode: 'insensitive' } },
              {
                shortDescriptionTh: {
                  contains: query.q,
                  mode: 'insensitive',
                },
              },
              {
                shortDescriptionEn: {
                  contains: query.q,
                  mode: 'insensitive',
                },
              },
            ],
          }
        : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.project.findMany({
        where,
        include: PROJECT_INCLUDE,
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
        skip,
        take: limit,
      }),
      this.prisma.project.count({ where }),
    ]);

    return { items, total };
  }

  findById(id: string): Promise<ProjectFull | null> {
    return this.prisma.project.findUnique({
      where: { id },
      include: PROJECT_INCLUDE,
    });
  }

  findBySlug(slug: string): Promise<ProjectFull | null> {
    return this.prisma.project.findUnique({
      where: { slug },
      include: PROJECT_INCLUDE,
    });
  }

  findRelated(
    projectId: string,
    categoryId: string,
    limit = 3,
  ): Promise<ProjectFull[]> {
    return this.prisma.project.findMany({
      where: {
        id: { not: projectId },
        categoryId,
        visibility: ProjectVisibility.PUBLISHED,
      },
      include: PROJECT_INCLUDE,
      orderBy: [{ isFeatured: 'desc' }, { sortOrder: 'asc' }],
      take: limit,
    });
  }

  async create(dto: CreateProjectDto): Promise<ProjectFull> {
    const { technologyIds, features, gallery, ...projectData } = dto;

    const visibility = dto.visibility ?? ProjectVisibility.DRAFT;
    const publishedAt =
      visibility === ProjectVisibility.PUBLISHED ? new Date() : null;

    return this.prisma.project.create({
      data: {
        ...projectData,
        visibility,
        publishedAt,
        technologies: technologyIds?.length
          ? {
              create: technologyIds.map((technologyId) => ({ technologyId })),
            }
          : undefined,
        features: features?.length
          ? {
              create: features.map((f, idx) => ({
                titleTh: f.titleTh,
                titleEn: f.titleEn,
                descriptionTh: f.descriptionTh,
                descriptionEn: f.descriptionEn,
                sortOrder: f.sortOrder ?? idx,
              })),
            }
          : undefined,
        gallery: gallery?.length
          ? {
              create: gallery.map((g, idx) => ({
                mediaId: g.mediaId,
                captionTh: g.captionTh,
                captionEn: g.captionEn,
                sortOrder: g.sortOrder ?? idx,
              })),
            }
          : undefined,
      },
      include: PROJECT_INCLUDE,
    });
  }

  async update(id: string, dto: UpdateProjectDto): Promise<ProjectFull> {
    const { technologyIds, features, gallery, ...projectData } = dto;

    return this.prisma.$transaction(async (tx) => {
      if (technologyIds !== undefined) {
        await tx.projectTechnology.deleteMany({ where: { projectId: id } });
        if (technologyIds.length > 0) {
          await tx.projectTechnology.createMany({
            data: technologyIds.map((technologyId) => ({
              projectId: id,
              technologyId,
            })),
          });
        }
      }

      if (features !== undefined) {
        await tx.projectFeature.deleteMany({ where: { projectId: id } });
        if (features.length > 0) {
          await tx.projectFeature.createMany({
            data: features.map((f, idx) => ({
              projectId: id,
              titleTh: f.titleTh,
              titleEn: f.titleEn,
              descriptionTh: f.descriptionTh,
              descriptionEn: f.descriptionEn,
              sortOrder: f.sortOrder ?? idx,
            })),
          });
        }
      }

      if (gallery !== undefined) {
        await tx.projectGallery.deleteMany({ where: { projectId: id } });
        if (gallery.length > 0) {
          await tx.projectGallery.createMany({
            data: gallery.map((g, idx) => ({
              projectId: id,
              mediaId: g.mediaId,
              captionTh: g.captionTh,
              captionEn: g.captionEn,
              sortOrder: g.sortOrder ?? idx,
            })),
          });
        }
      }

      return tx.project.update({
        where: { id },
        data: projectData,
        include: PROJECT_INCLUDE,
      });
    });
  }

  updateVisibility(
    id: string,
    visibility: ProjectVisibility,
    publishedAt: Date | null,
  ): Promise<ProjectFull> {
    return this.prisma.project.update({
      where: { id },
      data: { visibility, publishedAt },
      include: PROJECT_INCLUDE,
    });
  }

  updateFeatured(id: string, isFeatured: boolean): Promise<ProjectFull> {
    return this.prisma.project.update({
      where: { id },
      data: { isFeatured },
      include: PROJECT_INCLUDE,
    });
  }

  async reorder(items: ReorderProjectItemDto[]): Promise<void> {
    await this.prisma.$transaction(
      items.map((item) =>
        this.prisma.project.update({
          where: { id: item.id },
          data: { sortOrder: item.sortOrder },
        }),
      ),
    );
  }

  async delete(id: string): Promise<void> {
    await this.prisma.project.delete({ where: { id } });
  }
}

