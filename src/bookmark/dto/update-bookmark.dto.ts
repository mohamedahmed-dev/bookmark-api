import { IsString, IsOptional, IsUrl } from 'class-validator';

export class UpdateBookmarkDto {
  @IsUrl()
  @IsOptional()
  url?: string;

  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsOptional()
  tags?: string[];
}
