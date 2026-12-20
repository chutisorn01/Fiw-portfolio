import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProjectStatus, ProjectVisibility } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  Matches,
  Min,
  ValidateNested,
} from 'class-validator';

export class ProjectFeatureInputDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  titleTh!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  titleEn!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  descriptionTh?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  descriptionEn?: string;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}

export class ProjectGalleryInputDto {
  @ApiProperty()
  @IsUUID()
  mediaId!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  captionTh?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  captionEn?: string;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}

export class CreateProjectDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  nameTh!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  nameEn!: string;

  @ApiProperty({ example: 'smart-farm' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'slug must be lowercase alphanumeric with hyphens',
  })
  slug!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  shortDescriptionTh!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  shortDescriptionEn!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  overviewTh?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  overviewEn?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  problemTh?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  problemEn?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  solutionTh?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  solutionEn?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  objectivesTh?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  objectivesEn?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  responsibilitiesTh?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  responsibilitiesEn?: string;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsUUID()
  coverImageId?: string | null;

  @ApiProperty()
  @IsUUID()
  categoryId!: string;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsUrl()
  liveUrl?: string | null;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsUrl()
  githubUrl?: string | null;

  @ApiPropertyOptional({ enum: ProjectStatus, default: ProjectStatus.COMPLETED })
  @IsOptional()
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;

  @ApiPropertyOptional({
    enum: ProjectVisibility,
    default: ProjectVisibility.DRAFT,
  })
  @IsOptional()
  @IsEnum(ProjectVisibility)
  visibility?: ProjectVisibility;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  technologyIds?: string[];

  @ApiPropertyOptional({ type: [ProjectFeatureInputDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProjectFeatureInputDto)
  features?: ProjectFeatureInputDto[];

  @ApiPropertyOptional({ type: [ProjectGalleryInputDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProjectGalleryInputDto)
  gallery?: ProjectGalleryInputDto[];
}

