import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User, UserRole } from './user.entity';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly config: ConfigService,
  ) {}

  findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }

  create(email: string, passwordHash: string, role: UserRole = 'user'): Promise<User> {
    const user = this.userRepository.create({ email, password: passwordHash, role });
    return this.userRepository.save(user);
  }

  // La pornirea aplicatiei se creeaza automat contul de admin din .env
  // (ADMIN_EMAIL / ADMIN_PASSWORD), daca nu exista deja.
  async onModuleInit() {
    const email = this.config.get<string>('ADMIN_EMAIL');
    const password = this.config.get<string>('ADMIN_PASSWORD');
    if (!email || !password) return;
    if (await this.findByEmail(email)) return;
    await this.create(email, await bcrypt.hash(password, 10), 'admin');
    console.log(`Admin user created: ${email}`);
  }
}
