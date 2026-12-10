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
import { TrackService } from './track.service';
import { CreateTrackDto } from './dto/create-track.dto';
import { UpdateTrackDto } from './dto/update-track.dto';

@ApiTags('Tracks')
@Controller('tracks')
export class TrackController {
  constructor(private readonly trackService: TrackService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new track linked to an album' })
  @ApiBody({ type: CreateTrackDto })
  @ApiResponse({ status: 201, description: 'The track was created.' })
  create(@Body() dto: CreateTrackDto) {
    return this.trackService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tracks' })
  @ApiResponse({ status: 200, description: 'List of all tracks.' })
  findAll() {
    return this.trackService.findAll();
  }

  @Get('search')
  @ApiOperation({ summary: 'Search tracks by title (partial match)' })
  @ApiQuery({ name: 'q', required: true, example: 'Time' })
  @ApiResponse({ status: 200, description: 'List of matching tracks.' })
  search(@Query('q') q: string) {
    return this.trackService.search(q ?? '');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a track by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'The track found.' })
  @ApiResponse({ status: 404, description: 'Track not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.trackService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a track by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateTrackDto })
  @ApiResponse({ status: 200, description: 'The track was updated.' })
  @ApiResponse({ status: 404, description: 'Track not found.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTrackDto) {
    return this.trackService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a track by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'The track was deleted.' })
  @ApiResponse({ status: 404, description: 'Track not found.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.trackService.remove(id);
  }
}
