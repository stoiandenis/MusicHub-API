import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateAlbumDto {
  @ApiProperty({ example: 'The Dark Side of the Moon' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiPropertyOptional({ example: 1973 })
  @IsOptional()
  @IsInt()
  releaseYear?: number;

  @ApiPropertyOptional({ example: 9.5, description: 'Rating from 1 to 10' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(10)
  rating?: number;

  @ApiProperty({ example: 1, description: 'ID of the artist the album belongs to' })
  @IsInt()
  artistId: number;
}
