import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserAlbum } from './user-album.entity';
import { Album } from '../album/album.entity';
import { AddToCollectionDto } from './dto/add-to-collection.dto';

@Injectable()
export class CollectionService {
  constructor(
    @InjectRepository(UserAlbum)
    private readonly collectionRepository: Repository<UserAlbum>,
    @InjectRepository(Album)
    private readonly albumRepository: Repository<Album>,
  ) {}

  findMine(userId: number): Promise<UserAlbum[]> {
    return this.collectionRepository.find({
      where: { userId },
      relations: ['album', 'album.artist'],
      order: { addedAt: 'DESC' },
    });
  }

  async add(userId: number, dto: AddToCollectionDto): Promise<UserAlbum> {
    const album = await this.albumRepository.findOne({ where: { id: dto.albumId } });
    if (!album) {
      throw new NotFoundException(`Album with id ${dto.albumId} was not found`);
    }
    const existing = await this.collectionRepository.findOne({
      where: { userId, albumId: dto.albumId },
    });
    if (existing) {
      throw new ConflictException('This album is already in your collection');
    }
    const item = this.collectionRepository.create({
      userId,
      albumId: dto.albumId,
      rating: dto.rating,
    });
    return this.collectionRepository.save(item);
  }

  async updateRating(userId: number, albumId: number, rating: number): Promise<UserAlbum> {
    const item = await this.findItem(userId, albumId);
    item.rating = rating;
    return this.collectionRepository.save(item);
  }

  async remove(userId: number, albumId: number): Promise<void> {
    const item = await this.findItem(userId, albumId);
    await this.collectionRepository.remove(item);
  }

  // Statistici personale: cate albume am si ce rating mediu le-am dat
  async stats(userId: number) {
    const items = await this.collectionRepository.find({ where: { userId } });
    const rated = items.filter((i) => i.rating != null);
    const averageRating =
      rated.length > 0
        ? rated.reduce((sum, i) => sum + Number(i.rating), 0) / rated.length
        : null;
    return { totalAlbums: items.length, ratedAlbums: rated.length, averageRating };
  }

  private async findItem(userId: number, albumId: number): Promise<UserAlbum> {
    const item = await this.collectionRepository.findOne({ where: { userId, albumId } });
    if (!item) {
      throw new NotFoundException('This album is not in your collection');
    }
    return item;
  }
}
