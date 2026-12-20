import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateEducationDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  institution!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  degreeTh!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  degreeEn!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  fieldOfStudy!: string;

  @ApiProperty({ example: '2021-06-01T00:00:00.000Z' })
  @IsDateString()
  startDate!: string;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsDateString()
  endDate?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  descriptionTh?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  descriptionEn?: string;
}

export class UpdateEducationDto extends PartialType(CreateEducationDto) {}

