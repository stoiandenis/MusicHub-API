import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Album } from '../album/album.entity';

@Entity('tracks')
export class Track {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  // Track length in seconds
  @Column({ name: 'duration_seconds' })
  durationSeconds: number;

  @Column({ name: 'track_number', nullable: true })
  trackNumber: number;

  @Column({ name: 'album_id' })
  albumId: number;

  @ManyToOne(() => Album, (album) => album.tracks, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'album_id' })
  album: Album;
}
