import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateTrackDto {
  @ApiProperty({ example: 'Time' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 413, description: 'Track length in seconds' })
  @IsInt()
  @Min(1)
  durationSeconds: number;

  @ApiPropertyOptional({ example: 4 })
  @IsOptional()
  @IsInt()
  trackNumber?: number;

  @ApiProperty({ example: 1, description: 'ID of the album the track belongs to' })
  @IsInt()
  albumId: number;
}
