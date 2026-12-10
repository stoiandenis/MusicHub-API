import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Artist } from './artist.entity';
import { CreateArtistDto } from './dto/create-artist.dto';
import { UpdateArtistDto } from './dto/update-artist.dto';

@Injectable()
export class ArtistService {
  constructor(
    @InjectRepository(Artist)
    private readonly artistRepository: Repository<Artist>,
  ) {}

  create(dto: CreateArtistDto): Promise<Artist> {
    const artist = this.artistRepository.create(dto);
    return this.artistRepository.save(artist);
  }

  findAll(): Promise<Artist[]> {
    return this.artistRepository.find({ relations: ['albums'] });
  }

  async findOne(id: number): Promise<Artist> {
    const artist = await this.artistRepository.findOne({
      where: { id },
      relations: ['albums'],
    });
    if (!artist) {
      throw new NotFoundException(`Artist with id ${id} was not found`);
    }
    return artist;
  }

  async update(id: number, dto: UpdateArtistDto): Promise<Artist> {
    const artist = await this.findOne(id);
    Object.assign(artist, dto);
    return this.artistRepository.save(artist);
  }

  async remove(id: number): Promise<void> {
    const artist = await this.findOne(id);
    await this.artistRepository.remove(artist);
  }

  // Cautare dupa nume (partial match, case-insensitive)
  search(query: string): Promise<Artist[]> {
    return this.artistRepository.find({
      where: { name: ILike(`%${query}%`) },
      relations: ['albums'],
    });
  }

  // Functie custom (Phase 5): statistici despre un artist
  async getStats(id: number) {
    const artist = await this.findOne(id);
    const albums = artist.albums ?? [];
    const totalAlbums = albums.length;
    const ratedAlbums = albums.filter((a) => a.rating != null);
    const averageRating =
      ratedAlbums.length > 0
        ? ratedAlbums.reduce((sum, a) => sum + Number(a.rating), 0) /
          ratedAlbums.length
        : null;

    return {
      artistId: artist.id,
      artistName: artist.name,
      totalAlbums,
      averageAlbumRating: averageRating,
    };
  }
}
