import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class CreateCourseDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  id?: number;

  @IsString()
  @MinLength(1)
  courseName!: string;

  @Type(() => Number)
  @IsNumber()
  @Min(1)
  duration!: number;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  tuition!: number;

  @IsString()
  @MinLength(1)
  description!: string;

  @IsOptional()
  @IsBoolean()
  status?: boolean;
}
