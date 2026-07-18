import { IsInt, IsNotEmpty, IsOptional, IsString, IsUrl, Max, Min } from 'class-validator';

export class CreateArtworkDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  artist: string;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsInt()
  @Min(1900)
  @Max(2100)
  year: number;

  @IsUrl()
  image: string;

  @IsString()
  @IsOptional()
  description?: string;
}
