import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import { AlbumService } from './album.service';
import { TrackService } from '../track/track.service';
import { CreateAlbumDto } from './dto/create-album.dto';
import { UpdateAlbumDto } from './dto/update-album.dto';

@ApiTags('Albums')
@Controller('albums')
export class AlbumController {
  constructor(
    private readonly albumService: AlbumService,
    private readonly trackService: TrackService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new album linked to an artist' })
  @ApiBody({ type: CreateAlbumDto })
  @ApiResponse({ status: 201, description: 'The album was created.' })
  create(@Body() dto: CreateAlbumDto) {
    return this.albumService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all albums' })
  @ApiResponse({ status: 200, description: 'List of all albums.' })
  findAll() {
    return this.albumService.findAll();
  }

  @Get('search')
  @ApiOperation({ summary: 'Search albums by title (partial match)' })
  @ApiQuery({ name: 'q', required: true, example: 'Dark Side' })
  @ApiResponse({ status: 200, description: 'List of matching albums.' })
  search(@Query('q') q: string) {
    return this.albumService.search(q ?? '');
  }

  @Get('top-rated')
  @ApiOperation({ summary: 'Top albums by rating' })
  @ApiQuery({ name: 'limit', required: false, example: 5 })
  @ApiResponse({ status: 200, description: 'List of the highest-rated albums.' })
  topRated(@Query('limit') limit?: string) {
    return this.albumService.findTopRated(limit ? parseInt(limit, 10) : 5);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an album by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'The album found.' })
  @ApiResponse({ status: 404, description: 'Album not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.albumService.findOne(id);
  }

  @Get(':id/tracks')
  @ApiOperation({ summary: 'Nested route: all tracks of an album' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'List of tracks in the album.' })
  findTracks(@Param('id', ParseIntPipe) id: number) {
    return this.trackService.findByAlbum(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update an album by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateAlbumDto })
  @ApiResponse({ status: 200, description: 'The album was updated.' })
  @ApiResponse({ status: 404, description: 'Album not found.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateAlbumDto) {
    return this.albumService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an album by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'The album was deleted.' })
  @ApiResponse({ status: 404, description: 'Album not found.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.albumService.remove(id);
  }
}
