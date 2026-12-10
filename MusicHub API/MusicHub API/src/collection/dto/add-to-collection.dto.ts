import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, Max, Min } from 'class-validator';

export class AddToCollectionDto {
  @ApiProperty({ example: 1, description: 'ID of the album from the catalog' })
  @IsInt()
  albumId: number;

  @ApiPropertyOptional({ example: 9, description: 'Your personal rating from 1 to 10' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(10)
  rating?: number;
}
