import { Injectable } from '@nestjs/common';

import { PrismaService } from 'src/modules/prisma/services/prisma.service';
import { CreateUserDto } from '../dto/create-user.dto';

@Injectable()
export class UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getAllUsers() {
    return await this.prisma.user.findMany();
  }

  async getUserById(id: string) {
    return await this.prisma.user.findUnique({ where: { id } });
  }

  async createUser(userData: CreateUserDto) {
    const data = {
      ...userData,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    return await this.prisma.user.create({ data });
  }

  async updateUserPassword(id: string, newPassword: string) {
    return await this.prisma.user.update({
      where: { id },
      data: {
        password: newPassword,
        version: {
          increment: 1,
        },
        updatedAt: Date.now(),
      },
    });
  }

  async deleteUser(id: string) {
    return await this.prisma.user.delete({ where: { id } });
  }
}
