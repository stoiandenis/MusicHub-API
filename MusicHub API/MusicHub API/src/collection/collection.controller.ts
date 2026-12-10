import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CollectionService } from './collection.service';
import { AddToCollectionDto } from './dto/add-to-collection.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

// Toate rutele de aici cer un utilizator logat (token JWT)
@ApiTags('My collection')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('collection')
export class CollectionController {
  constructor(private readonly collectionService: CollectionService) {}

  @Get()
  @ApiOperation({ summary: 'Get my collection (albums I added, with my ratings)' })
  @ApiResponse({ status: 200, description: 'List of albums in my collection.' })
  @ApiResponse({ status: 401, description: 'Missing or invalid token.' })
  findMine(@CurrentUser() user: { userId: number }) {
    return this.collectionService.findMine(user.userId);
  }

  @Get('stats')
  @ApiOperation({ summary: 'My collection statistics (album count, my average rating)' })
  @ApiResponse({ status: 200, description: 'Statistics of my collection.' })
  stats(@CurrentUser() user: { userId: number }) {
    return this.collectionService.stats(user.userId);
  }

  @Post()
  @ApiOperation({ summary: 'Add an album from the catalog to my collection' })
  @ApiBody({ type: AddToCollectionDto })
  @ApiResponse({ status: 201, description: 'The album was added to my collection.' })
  @ApiResponse({ status: 404, description: 'Album not found in the catalog.' })
  @ApiResponse({ status: 409, description: 'The album is already in my collection.' })
  add(@CurrentUser() user: { userId: number }, @Body() dto: AddToCollectionDto) {
    return this.collectionService.add(user.userId, dto);
  }

  @Put(':albumId')
  @ApiOperation({ summary: 'Change my personal rating of an album in my collection' })
  @ApiParam({ name: 'albumId', type: Number })
  @ApiBody({ type: UpdateRatingDto })
  @ApiResponse({ status: 200, description: 'The rating was updated.' })
  @ApiResponse({ status: 404, description: 'The album is not in my collection.' })
  updateRating(
    @CurrentUser() user: { userId: number },
    @Param('albumId', ParseIntPipe) albumId: number,
    @Body() dto: UpdateRatingDto,
  ) {
    return this.collectionService.updateRating(user.userId, albumId, dto.rating);
  }

  @Delete(':albumId')
  @ApiOperation({ summary: 'Remove an album from my collection' })
  @ApiParam({ name: 'albumId', type: Number })
  @ApiResponse({ status: 200, description: 'The album was removed from my collection.' })
  @ApiResponse({ status: 404, description: 'The album is not in my collection.' })
  remove(
    @CurrentUser() user: { userId: number },
    @Param('albumId', ParseIntPipe) albumId: number,
  ) {
    return this.collectionService.remove(user.userId, albumId);
  }
}
