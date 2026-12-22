// gateway/src/auth/auth.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { AuthService } from './auth.service';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Registrasi akun pelanggan atau admin bengkel' })
  @ApiBody({
    schema: {
      example: { nama: 'Budi Santoso', email: 'budi@bengkelku.id', password: 'password123', role: 'pelanggan' },
    },
  })
  register(@Body() body: { nama: string; email: string; password: string; role?: string }) {
    return this.authService.register(body.nama, body.email, body.password, body.role || 'pelanggan');
  }

  @Post('login')
  @ApiOperation({ summary: 'Login untuk mendapatkan token JWT' })
  @ApiBody({
    schema: {
      example: { email: 'budi@bengkelku.id', password: 'password123' },
    },
  })
  login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }
}