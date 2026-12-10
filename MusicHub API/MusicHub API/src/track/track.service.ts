import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Track } from './track.entity';
import { CreateTrackDto } from './dto/create-track.dto';
import { UpdateTrackDto } from './dto/update-track.dto';

@Injectable()
export class TrackService {
  constructor(
    @InjectRepository(Track)
    private readonly trackRepository: Repository<Track>,
  ) {}

  create(dto: CreateTrackDto): Promise<Track> {
    const track = this.trackRepository.create(dto);
    return this.trackRepository.save(track);
  }

  findAll(): Promise<Track[]> {
    return this.trackRepository.find({ relations: ['album'] });
  }

  async findOne(id: number): Promise<Track> {
    const track = await this.trackRepository.findOne({
      where: { id },
      relations: ['album'],
    });
    if (!track) {
      throw new NotFoundException(`Track with id ${id} was not found`);
    }
    return track;
  }

  // Ruta imbricata: GET /albums/:albumId/tracks
  findByAlbum(albumId: number): Promise<Track[]> {
    return this.trackRepository.find({
      where: { albumId },
      order: { trackNumber: 'ASC' },
    });
  }

  async update(id: number, dto: UpdateTrackDto): Promise<Track> {
    const track = await this.findOne(id);
    Object.assign(track, dto);
    return this.trackRepository.save(track);
  }

  async remove(id: number): Promise<void> {
    const track = await this.findOne(id);
    await this.trackRepository.remove(track);
  }

  search(query: string): Promise<Track[]> {
    return this.trackRepository.find({
      where: { title: ILike(`%${query}%`) },
      relations: ['album'],
    });
  }
}
