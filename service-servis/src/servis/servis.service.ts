import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ServisService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.servis.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async findOne(id: number) {
    const data = await this.prisma.servis.findUnique({ where: { id } });
    if (!data) throw new RpcException({ statusCode: 404, message: `Data servis id ${id} tidak ditemukan` });
    return data;
  }

  create(dto: { userId: number; kendaraanId: number; jadwalSlotId: number; keluhan: string }) {
    return this.prisma.servis.create({ data: dto });
  }

  async update(id: number, dto: Partial<{ keluhan: string; statusProgres: string; totalBiaya: number }>) {
    await this.findOne(id);
    return this.prisma.servis.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.servis.delete({ where: { id } });
    return { message: 'Data servis berhasil dihapus' };
  }
}