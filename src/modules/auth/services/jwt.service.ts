import { Injectable } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import * as process from 'process';
import { EncryptedData } from '../types/encrypted-data.type';

@Injectable()
export class JwtService {
  constructor(private readonly jwtService: NestJwtService) {}

  async getTokens(encryptedData: EncryptedData) {
    const [accessToken, refreshToken] = await Promise.all([
      this.generateToken(
        encryptedData,
        process.env.JWT_SECRET_KEY,
        process.env.TOKEN_EXPIRE_TIME,
      ),
      this.generateToken(
        encryptedData,
        process.env.JWT_SECRET_REFRESH_KEY,
        process.env.TOKEN_REFRESH_EXPIRE_TIME,
      ),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }

  async generateToken(
    encryptedData: EncryptedData,
    secret: string,
    expiresIn: string,
  ) {
    return await this.jwtService.signAsync(
      { ...encryptedData },
      {
        secret,
        expiresIn,
      },
    );
  }

  hashData(data: string) {
    const rounds = parseInt(process.env.CRYPT_SALT) || 10;

    return bcrypt.hash(data, rounds);
  }

  async matchHash(data: string, hash: string) {
    return bcrypt.compare(data, hash);
  }

  async verifyToken(token: string) {
    return this.jwtService.verifyAsync(token);
  }
}
