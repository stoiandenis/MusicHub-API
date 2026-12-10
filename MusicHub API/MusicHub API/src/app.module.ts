import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArtistModule } from './artist/artist.module';
import { AlbumModule } from './album/album.module';
import { TrackModule } from './track/track.module';
import { Artist } from './artist/artist.entity';
import { Album } from './album/album.entity';
import { Track } from './track/track.entity';
import { User } from './users/user.entity';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { UserAlbum } from './collection/user-album.entity';
import { CollectionModule } from './collection/collection.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 5432),
        username: config.get<string>('DB_USER', 'musicuser'),
        password: config.get<string>('DB_PASS', 'musicsecret'),
        database: config.get<string>('DB_NAME', 'musicdb'),
        entities: [Artist, Album, Track, User, UserAlbum],
        synchronize: true, // OK pentru test/dezvoltare
      }),
    }),
    ArtistModule,
    AlbumModule,
    TrackModule,
    UsersModule,
    AuthModule,
    CollectionModule,
  ],
})
export class AppModule {}
