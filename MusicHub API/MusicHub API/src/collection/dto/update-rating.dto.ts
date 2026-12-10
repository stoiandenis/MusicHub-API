import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, Max, Min } from 'class-validator';

export class UpdateRatingDto {
  @ApiProperty({ example: 8.5, description: 'Your personal rating from 1 to 10' })
  @IsNumber()
  @Min(1)
  @Max(10)
  rating: number;
}
