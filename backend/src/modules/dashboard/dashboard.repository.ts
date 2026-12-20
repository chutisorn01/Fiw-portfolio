import { Injectable } from '@nestjs/common';
import { MessageStatus, ProjectVisibility } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class DashboardRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary() {
    const [
      totalProjects,
      publishedProjects,
      draftProjects,
      categoriesCount,
      technologiesCount,
      totalMessages,
      unreadMessages,
      recentProjects,
      recentMessages,
    ] = await this.prisma.$transaction([
      this.prisma.project.count(),
      this.prisma.project.count({
        where: { visibility: ProjectVisibility.PUBLISHED },
      }),
      this.prisma.project.count({
        where: { visibility: ProjectVisibility.DRAFT },
      }),
      this.prisma.category.count(),
      this.prisma.technology.count(),
      this.prisma.message.count(),
      this.prisma.message.count({
        where: { status: MessageStatus.UNREAD },
      }),
      this.prisma.project.findMany({
        take: 5,
        orderBy: { updatedAt: 'desc' },
        select: {
          id: true,
          nameTh: true,
          nameEn: true,
          slug: true,
          status: true,
          visibility: true,
          isFeatured: true,
          updatedAt: true,
        },
      }),
      this.prisma.message.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          email: true,
          subject: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

    return {
      stats: {
        totalProjects,
        publishedProjects,
        draftProjects,
        categoriesCount,
        technologiesCount,
        totalMessages,
        unreadMessages,
      },
      recentProjects,
      recentMessages,
    };
  }
}

