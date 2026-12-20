import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UploadMediaDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  altTextTh?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  altTextEn?: string;
}

export class QueryMediaDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  q?: string;
}

