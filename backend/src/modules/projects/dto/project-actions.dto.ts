import { ApiProperty } from '@nestjs/swagger';
import { ProjectVisibility } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';

export class PublishProjectDto {
  @ApiProperty({ enum: ProjectVisibility })
  @IsEnum(ProjectVisibility)
  visibility!: ProjectVisibility;
}

export class FeatureProjectDto {
  @ApiProperty()
  @IsBoolean()
  isFeatured!: boolean;
}

export class ReorderProjectItemDto {
  @ApiProperty()
  @IsUUID()
  id!: string;

  @ApiProperty()
  @IsInt()
  @Min(0)
  sortOrder!: number;
}

export class ReorderProjectsDto {
  @ApiProperty({ type: [ReorderProjectItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ReorderProjectItemDto)
  items!: ReorderProjectItemDto[];
}

