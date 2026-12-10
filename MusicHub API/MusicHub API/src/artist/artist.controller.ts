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
import { ArtistService } from './artist.service';
import { AlbumService } from '../album/album.service';
import { CreateArtistDto } from './dto/create-artist.dto';
import { UpdateArtistDto } from './dto/update-artist.dto';

@ApiTags('Artists')
@Controller('artists')
export class ArtistController {
  constructor(
    private readonly artistService: ArtistService,
    private readonly albumService: AlbumService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new artist' })
  @ApiBody({ type: CreateArtistDto })
  @ApiResponse({ status: 201, description: 'The artist was created.' })
  create(@Body() dto: CreateArtistDto) {
    return this.artistService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all artists' })
  @ApiResponse({ status: 200, description: 'List of all artists.' })
  findAll() {
    return this.artistService.findAll();
  }

  @Get('search')
  @ApiOperation({ summary: 'Search artists by name (partial match)' })
  @ApiQuery({ name: 'q', required: true, example: 'Floyd' })
  @ApiResponse({ status: 200, description: 'List of matching artists.' })
  search(@Query('q') q: string) {
    return this.artistService.search(q ?? '');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an artist by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'The artist found.' })
  @ApiResponse({ status: 404, description: 'Artist not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.artistService.findOne(id);
  }

  @Get(':id/albums')
  @ApiOperation({ summary: 'Nested route: all albums of an artist' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'List of albums by the artist.' })
  findAlbums(@Param('id', ParseIntPipe) id: number) {
    return this.albumService.findByArtist(id);
  }

  @Get(':id/stats')
  @ApiOperation({ summary: 'Aggregated artist statistics (album count, average rating)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Artist statistics.' })
  getStats(@Param('id', ParseIntPipe) id: number) {
    return this.artistService.getStats(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update an artist by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateArtistDto })
  @ApiResponse({ status: 200, description: 'The artist was updated.' })
  @ApiResponse({ status: 404, description: 'Artist not found.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateArtistDto) {
    return this.artistService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an artist by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'The artist was deleted.' })
  @ApiResponse({ status: 404, description: 'Artist not found.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.artistService.remove(id);
  }
}
