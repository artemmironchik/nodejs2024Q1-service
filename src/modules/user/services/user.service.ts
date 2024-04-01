import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserRepository } from '../repositories/user.repository';
import { isUUID } from 'class-validator';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdatePasswordDto } from '../dto/update-password.dto';
import { User } from '../types/user';

@Injectable()
export class UserService {
  constructor(private userRepository: UserRepository) {}

  async getAllUsers() {
    const users = await this.userRepository.getAllUsers();

    return users.map((user) => {
      const { password, ...userWithoutPassword } = user;

      return this.convertDate(userWithoutPassword);
    });
  }

  async getUserById(id: string) {
    this.isIdValid(id);

    const user = await this.isUserExists(id);

    const { password, ...userWithoutPassword } = user;

    return this.convertDate(userWithoutPassword);
  }

  async getUserByLogin(login: string) {
    const user = await this.userRepository.getUserByLogin(login);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async createUser(userData: CreateUserDto) {
    const { password, ...userWithoutPassword } =
      await this.userRepository.createUser(userData);

    return this.convertDate(userWithoutPassword);
  }

  async updateUserPassword(
    id: string,
    { oldPassword, newPassword }: UpdatePasswordDto,
  ) {
    this.isIdValid(id);

    const user = await this.isUserExists(id);

    if (user.password !== oldPassword) {
      throw new ForbiddenException('Old password is wrong');
    }

    const { password, ...userWithoutPassword } =
      await this.userRepository.updateUserPassword(id, newPassword);

    return this.convertDate(userWithoutPassword);
  }

  async deleteUser(id: string) {
    this.isIdValid(id);

    await this.isUserExists(id);

    return this.userRepository.deleteUser(id);
  }

  private isIdValid(id: string) {
    if (!isUUID(id)) {
      throw new BadRequestException(`Invalid user id ${id}`);
    }
  }

  private async isUserExists(id: string) {
    const user = await this.userRepository.getUserById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  private convertDate(user: Omit<User, 'password'>) {
    return {
      ...user,
      createdAt: new Date(user.createdAt).getTime(),
      updatedAt: new Date(user.updatedAt).getTime(),
    };
  }
}
