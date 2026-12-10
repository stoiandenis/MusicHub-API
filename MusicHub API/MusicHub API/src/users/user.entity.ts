import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export type UserRole = 'user' | 'admin';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  // unique => PostgreSQL creeaza automat si un index pe email
  @Column({ unique: true })
  email: string;

  // Aici se pastreaza HASH-ul bcrypt, niciodata parola in clar
  @Column()
  password: string;

  @Column({ type: 'varchar', default: 'user' })
  role: UserRole;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
