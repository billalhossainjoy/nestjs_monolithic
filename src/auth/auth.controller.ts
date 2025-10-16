import { Controller, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ConfigService } from '@nestjs/config';

@Controller('custom-auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}
  @Get('auth')
  test() {
    return this.configService.get<string>('BETTER_AUTH_SECRET');
  }
}
