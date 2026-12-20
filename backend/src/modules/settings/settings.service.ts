import { Injectable } from '@nestjs/common';
import { UpdateSettingsDto } from './dto/update-settings.dto';
import { SettingsRepository } from './settings.repository';

@Injectable()
export class SettingsService {
  constructor(private readonly settingsRepository: SettingsRepository) {}

  async getAllMap(): Promise<Record<string, string>> {
    const rows = await this.settingsRepository.findAll();
    return rows.reduce<Record<string, string>>((acc, row) => {
      acc[row.key] = row.value;
      return acc;
    }, {});
  }

  async updateMany(dto: UpdateSettingsDto): Promise<Record<string, string>> {
    await this.settingsRepository.upsertMany(dto.items);
    return this.getAllMap();
  }
}

