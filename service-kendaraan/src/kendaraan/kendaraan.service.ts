import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class KendaraanService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.kendaraan.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async findOne(id: number) {
    const data = await this.prisma.kendaraan.findUnique({ where: { id } });
    if (!data) throw new RpcException({ statusCode: 404, message: `Kendaraan id ${id} tidak ditemukan` });
    return data;
  }

  create(dto: { userId: number; platNomor: string; merk: string; tipe: string; tahun: number }) {
    return this.prisma.kendaraan.create({ data: dto });
  }

  async update(id: number, dto: Partial<{ platNomor: string; merk: string; tipe: string; tahun: number }>) {
    await this.findOne(id);
    return this.prisma.kendaraan.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.kendaraan.delete({ where: { id } });
    return { message: 'Kendaraan berhasil dihapus' };
  }
}