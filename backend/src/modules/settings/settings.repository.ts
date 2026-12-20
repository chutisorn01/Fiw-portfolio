import { Injectable } from '@nestjs/common';
import { Setting } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { SettingItemDto } from './dto/update-settings.dto';

@Injectable()
export class SettingsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Setting[]> {
    return this.prisma.setting.findMany({
      orderBy: { key: 'asc' },
    });
  }

  async upsertMany(items: SettingItemDto[]): Promise<Setting[]> {
    return this.prisma.$transaction(
      items.map((item) =>
        this.prisma.setting.upsert({
          where: { key: item.key },
          update: { value: item.value },
          create: { key: item.key, value: item.value },
        }),
      ),
    );
  }
}

