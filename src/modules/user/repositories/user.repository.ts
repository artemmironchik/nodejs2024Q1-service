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

  async getUserByLogin(login: string) {
    return await this.prisma.user.findFirst({ where: { login } });
  }

  async createUser(userData: CreateUserDto) {
    return await this.prisma.user.create({ data: userData });
  }

  async updateUserPassword(id: string, newPassword: string) {
    return await this.prisma.user.update({
      where: { id },
      data: {
        password: newPassword,
        version: {
          increment: 1,
        },
      },
    });
  }

  async deleteUser(id: string) {
    return await this.prisma.user.delete({ where: { id } });
  }
}
