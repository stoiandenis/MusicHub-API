import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Artist } from '../artist/artist.entity';
import { Track } from '../track/track.entity';

@Entity('albums')
export class Album {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ name: 'release_year', nullable: true })
  releaseYear: number;

  // Rating-ul pe care utilizatorul il acorda albumului, de la 1 la 10
  @Column({ type: 'decimal', precision: 3, scale: 1, nullable: true })
  rating: number;

  @Column({ name: 'artist_id' })
  artistId: number;

  @ManyToOne(() => Artist, (artist) => artist.albums, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'artist_id' })
  artist: Artist;

  // Un album (parinte) are mai multe piese (copii) -> relatie 1:N
  @OneToMany(() => Track, (track) => track.album)
  tracks: Track[];
}
