import { IsString, IsOptional, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class EducationDto {
  @ApiProperty({ example: 'Stanford University' })
  @IsString()
  institution: string;

  @ApiProperty({ example: 'Computer Science' })
  @IsString()
  fieldOfStudy: string;

  @ApiPropertyOptional({ example: "Bachelor's" })
  @IsOptional()
  @IsString()
  degree?: string;

  @ApiProperty()
  @IsDateString()
  startDate: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({ example: '3.9' })
  @IsOptional()
  @IsString()
  grade?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  activities?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;
}
