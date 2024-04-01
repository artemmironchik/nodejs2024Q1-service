import {
  Controller,
  Request,
  Post,
  HttpCode,
  HttpStatus,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { AuthDto } from '../dto/auth.dto';
import { RefreshDto } from '../dto/refresh.dto';
import { AccessTokenGuard } from 'src/guards/access-token.guard';
import { RefreshTokenGuard } from 'src/guards/refresh-token.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  login(@Body() data: AuthDto) {
    return this.authService.login(data);
  }

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  signup(@Body() data: AuthDto) {
    return this.authService.signUp(data);
  }

  @UseGuards(AccessTokenGuard)
  @UseGuards(RefreshTokenGuard)
  @Post('refresh')
  refresh(@Body() data: RefreshDto, @Req() req) {
    return this.authService.refresh(data, req.user);
  }
}
