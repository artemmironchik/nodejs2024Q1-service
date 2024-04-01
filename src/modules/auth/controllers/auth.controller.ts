import { Controller, Post, HttpCode, HttpStatus, Body } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { AuthDto } from '../dto/auth.dto';
import { RefreshDto } from '../dto/refresh.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@Body() data: AuthDto) {
    return this.authService.login(data);
  }

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  signup(@Body() data: AuthDto) {
    return this.authService.signUp(data);
  }

  @HttpCode(HttpStatus.OK)
  @Post('refresh')
  refresh(@Body() data: RefreshDto) {
    return this.authService.refresh(data);
  }
}
