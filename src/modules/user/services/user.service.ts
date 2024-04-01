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

@Injectable()
export class UserService {
  constructor(private userRepository: UserRepository) {}

  async getAllUsers() {
    const users = await this.userRepository.getAllUsers();

    return users.map((user) => {
      const { password, ...userWithoutPassword } = user;

      return userWithoutPassword;
    });
  }

  async findUserById(id: string) {
    this.isIdValid(id);

    const user = await this.isUserExists(id);

    const { password, ...userWithoutPassword } = user;

    return userWithoutPassword;
  }

  async createUser(userData: CreateUserDto) {
    const { password, ...userWithoutPassword } =
      await this.userRepository.createUser(userData);

    return userWithoutPassword;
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

    return userWithoutPassword;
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
}
