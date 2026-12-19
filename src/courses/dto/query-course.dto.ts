import { IsOptional, IsString } from 'class-validator';

export class QueryCourseDto {
  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  open?: string;

  @IsOptional()
  @IsString()
  isOpen?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  q?: string;
}
