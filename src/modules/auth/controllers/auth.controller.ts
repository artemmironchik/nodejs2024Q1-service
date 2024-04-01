import {
  Controller,
  Request,
  Post,
  HttpCode,
  HttpStatus,
  Body,
  Req,
} from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { AuthDto } from '../dto/auth.dto';
import { RefreshDto } from '../dto/refresh.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Request() req) {
    return this.authService.login(req.user);
  }

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  signup(@Body() data: AuthDto) {
    return this.authService.signUp(data);
  }

  @Post('refresh')
  refresh(@Body() data: RefreshDto, @Req() req) {
    return this.authService.refresh(data, req.user);
  }
}
