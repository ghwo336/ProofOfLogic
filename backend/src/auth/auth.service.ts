import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { User } from '../user/entities/user.entity';

export interface JwtPayload {
  userId: string;
  provider: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async validateOAuthUser(
    provider: 'google',
    providerId: string,
    email: string,
  ): Promise<User> {
    return this.userService.findOrCreate(provider, providerId, email);
  }

  generateJwt(user: User): string {
    const payload: JwtPayload = {
      userId: user.id,
      provider: user.provider,
    };
    return this.jwtService.sign(payload);
  }

  async validateJwtUser(payload: JwtPayload): Promise<User | null> {
    return this.userService.findById(payload.userId);
  }
}
