import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Album } from '../album/album.entity';

// Tabel de legatura (many-to-many): un utilizator poate avea multe albume
// in colectia sa, iar un album poate fi in colectiile mai multor utilizatori.
// Ratingul personal al utilizatorului pentru album se pastreaza aici.
@Entity('user_albums')
@Unique(['userId', 'albumId']) // acelasi album nu poate fi adaugat de doua ori
export class UserAlbum {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ name: 'album_id' })
  albumId: number;

  @Column({ type: 'decimal', precision: 3, scale: 1, nullable: true })
  rating: number;

  @CreateDateColumn({ name: 'added_at' })
  addedAt: Date;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Album, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'album_id' })
  album: Album;
}
