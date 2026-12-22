import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JadwalService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.jadwalSlot.findMany({ orderBy: { id: 'asc' } });
  }

  async findOne(id: number) {
    const data = await this.prisma.jadwalSlot.findUnique({ where: { id } });
    if (!data) throw new RpcException({ statusCode: 404, message: `Jadwal slot id ${id} tidak ditemukan` });
    return data;
  }

  create(dto: { tanggal: string; jamMulai: string; kuotaTersedia: number; status?: string }) {
    return this.prisma.jadwalSlot.create({ data: dto });
  }

  async update(id: number, dto: Partial<{ tanggal: string; jamMulai: string; kuotaTersedia: number; status: string }>) {
    await this.findOne(id);
    return this.prisma.jadwalSlot.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.jadwalSlot.delete({ where: { id } });
    return { message: 'Slot jadwal berhasil dihapus' };
  }
}