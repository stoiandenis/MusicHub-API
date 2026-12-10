import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, Not, IsNull } from 'typeorm';
import { Album } from './album.entity';
import { CreateAlbumDto } from './dto/create-album.dto';
import { UpdateAlbumDto } from './dto/update-album.dto';

@Injectable()
export class AlbumService {
  constructor(
    @InjectRepository(Album)
    private readonly albumRepository: Repository<Album>,
  ) {}

  create(dto: CreateAlbumDto): Promise<Album> {
    const album = this.albumRepository.create(dto);
    return this.albumRepository.save(album);
  }

  findAll(): Promise<Album[]> {
    return this.albumRepository.find({ relations: ['artist', 'tracks'] });
  }

  async findOne(id: number): Promise<Album> {
    const album = await this.albumRepository.findOne({
      where: { id },
      relations: ['artist', 'tracks'],
    });
    if (!album) {
      throw new NotFoundException(`Album with id ${id} was not found`);
    }
    return album;
  }

  // Ruta imbricata: GET /artists/:artistId/albums
  findByArtist(artistId: number): Promise<Album[]> {
    return this.albumRepository.find({
      where: { artistId },
      relations: ['tracks'],
    });
  }

  async update(id: number, dto: UpdateAlbumDto): Promise<Album> {
    const album = await this.findOne(id);
    Object.assign(album, dto);
    return this.albumRepository.save(album);
  }

  async remove(id: number): Promise<void> {
    const album = await this.findOne(id);
    await this.albumRepository.remove(album);
  }

  // Cautare dupa titlu
  search(query: string): Promise<Album[]> {
    return this.albumRepository.find({
      where: { title: ILike(`%${query}%`) },
      relations: ['artist'],
    });
  }

  // Functie custom (Phase 5): topul albumelor dupa rating
  findTopRated(limit: number): Promise<Album[]> {
    return this.albumRepository.find({
      where: { rating: Not(IsNull()) },
      relations: ['artist'],
      order: { rating: 'DESC' },
      take: limit,
    });
  }
}
