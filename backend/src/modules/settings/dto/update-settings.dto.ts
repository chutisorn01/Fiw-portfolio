import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsNotEmpty, IsString, ValidateNested } from 'class-validator';

export class SettingItemDto {
  @ApiProperty({ example: 'siteTitleTh' })
  @IsString()
  @IsNotEmpty()
  key!: string;

  @ApiProperty({ example: 'พอร์ตโฟลิโอนักพัฒนาซอฟต์แวร์' })
  @IsString()
  value!: string;
}

export class UpdateSettingsDto {
  @ApiProperty({ type: [SettingItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SettingItemDto)
  items!: SettingItemDto[];
}

