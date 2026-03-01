import { IsString, IsOptional, IsArray, IsEnum, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({ example: 'Excited to share my latest project!' })
  @IsString()
  @MaxLength(3000)
  content: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  mediaUrls?: string[];

  @ApiPropertyOptional({ enum: ['PUBLIC', 'CONNECTIONS', 'PRIVATE'] })
  @IsOptional()
  @IsString()
  visibility?: string;
}
