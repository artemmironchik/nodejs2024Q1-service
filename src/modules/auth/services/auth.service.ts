import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from './jwt.service';
import { AuthDto } from '../dto/auth.dto';
import { UserService } from 'src/modules/user/services/user.service';
import { RefreshDto } from '../dto/refresh.dto';
import { JwtPayload } from '../types/jwt-payload.type';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private userService: UserService,
  ) {}

  async login(data: AuthDto) {
    const user = await this.userService.getUserByLogin(data.login);

    if (!user) {
      throw new ForbiddenException('No user with such login');
    }

    const isPasswordMatches = await this.jwtService.matchHash(
      data.password,
      user.password,
    );

    if (!isPasswordMatches) {
      throw new ForbiddenException("Password doesn't match actual one");
    }

    return await this.jwtService.getTokens({
      userId: user.id,
      login: user.login,
    });
  }

  async signUp(authDto: AuthDto) {
    const hashedPassword = await this.jwtService.hashData(authDto.password);

    const newUser = await this.userService.createUser({
      ...authDto,
      password: hashedPassword,
    });

    const userCreds = {
      userId: newUser.id,
      login: newUser.login,
    };

    const tokens = await this.jwtService.getTokens(userCreds);

    return {
      ...tokens,
      id: newUser.id,
      login: newUser.login,
    };
  }

  async refresh(data: RefreshDto) {
    if (!data.refreshToken) {
      throw new UnauthorizedException('No refreshToken in body');
    }

    try {
      const payload: JwtPayload = await this.jwtService.verifyToken(
        data.refreshToken,
      );

      const user = await this.userService.getUserById(payload.userId);

      if (!user) {
        throw new ForbiddenException("User doesn't exist");
      }

      return await this.jwtService.getTokens({
        userId: user.id,
        login: user.login,
      });
    } catch (err) {
      console.log(err);
      throw new ForbiddenException();
    }
  }
}
