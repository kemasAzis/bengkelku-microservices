import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private users: { id: number; nama: string; email: string; passwordHash: string; role: string }[] = [];

  constructor(private jwtService: JwtService) {}

  async register(nama: string, email: string, password: string, role = 'pelanggan') {
    const exists = this.users.find((u) => u.email === email);
    if (exists) throw new ConflictException('Email sudah terdaftar');

    const passwordHash = await bcrypt.hash(password, 10);
    const user = { id: this.users.length + 1, nama, email, passwordHash, role };
    this.users.push(user);
    return { id: user.id, nama: user.nama, email: user.email, role: user.role };
  }

  async login(email: string, password: string) {
    const user = this.users.find((u) => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new UnauthorizedException('Email atau password salah');
    }
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      token_type: 'Bearer',
      role: user.role,
    };
  }
}