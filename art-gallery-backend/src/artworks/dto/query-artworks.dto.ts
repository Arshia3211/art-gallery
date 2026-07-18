import { IsOptional, IsString } from 'class-validator';

export class QueryArtworksDto {
  @IsOptional()
  @IsString()
  category?: string;
}
