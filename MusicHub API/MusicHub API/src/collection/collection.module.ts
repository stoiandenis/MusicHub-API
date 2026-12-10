import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserAlbum } from './user-album.entity';
import { Album } from '../album/album.entity';
import { CollectionService } from './collection.service';
import { CollectionController } from './collection.controller';

@Module({
  imports: [TypeOrmModule.forFeature([UserAlbum, Album])],
  controllers: [CollectionController],
  providers: [CollectionService],
})
export class CollectionModule {}
