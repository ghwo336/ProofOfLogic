import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findByProviderId(
    provider: 'google',
    providerId: string,
  ): Promise<User | null> {
    return this.userRepository.findOne({
      where: { provider, providerId },
    });
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { id } });
  }

  async findOrCreate(
    provider: 'google',
    providerId: string,
    email: string,
  ): Promise<User> {
    const existing = await this.findByProviderId(provider, providerId);
    if (existing) {
      return existing;
    }

    const user = this.userRepository.create({
      provider,
      providerId,
      email,
    });
    return this.userRepository.save(user);
  }
}
