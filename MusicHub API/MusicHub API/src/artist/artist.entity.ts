import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Album } from '../album/album.entity';

@Entity('artists')
export class Artist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  genre: string;

  @Column({ name: 'country', nullable: true })
  country: string;

  // Un artist (parinte) are mai multe albume (copii) -> relatie 1:N
  @OneToMany(() => Album, (album) => album.artist)
  albums: Album[];
}
