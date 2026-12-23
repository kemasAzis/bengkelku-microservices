import {
  Controller, Get, Post, Patch, Delete, Param, Body,
  Inject, ParseIntPipe, UseGuards, Request, HttpException,
  Version,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { firstValueFrom, catchError, throwError } from 'rxjs';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

const handleRpcError = (err: any) =>
  throwError(() => new HttpException(err?.message || 'Microservice error', err?.statusCode || 500));

@ApiTags('BengkelKu Gateway')
@Controller()
export class BengkelController {
  constructor(
    @Inject('KENDARAAN_SERVICE') private kendaraanClient: ClientProxy,
    @Inject('JADWAL_SERVICE') private jadwalClient: ClientProxy,
    @Inject('SERVIS_SERVICE') private servisClient: ClientProxy,
  ) {}

  // ================= KENDARAAN =================
  @Get('kendaraan')
  @ApiOperation({ summary: 'Menampilkan semua data kendaraan' })
  getAllKendaraan() {
    return firstValueFrom(this.kendaraanClient.send('kendaraan.findAll', {}).pipe(catchError(handleRpcError)));
  }

  @Post('kendaraan')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mendaftarkan kendaraan baru (Login required)' })
  @ApiBody({
    schema: { example: { platNomor: 'DR 1234 AB', merk: 'Honda', tipe: 'Vario 160', tahun: 2024 } },
  })
  createKendaraan(@Request() req: any, @Body() body: any) {
    return firstValueFrom(
      this.kendaraanClient
        .send('kendaraan.create', { ...body, userId: req.user.userId })
        .pipe(catchError(handleRpcError)),
    );
  }

  // ================= JADWAL SLOT =================
  @Get('jadwal')
  @ApiOperation({ summary: 'Melihat daftar slot jadwal servis' })
  getAllJadwal() {
    return firstValueFrom(this.jadwalClient.send('jadwal.findAll', {}).pipe(catchError(handleRpcError)));
  }

  @Post('jadwal')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat slot jadwal servis baru (Khusus Admin)' })
  @ApiBody({
    schema: { example: { tanggal: '2026-12-15', jamMulai: '09:00', kuotaTersedia: 5, status: 'TERSEDIA' } },
  })
  createJadwal(@Body() body: any) {
    return firstValueFrom(this.jadwalClient.send('jadwal.create', body).pipe(catchError(handleRpcError)));
  }

  // ================= SERVIS & KOMPOSISI =================
  @Get('servis')
  @ApiOperation({ summary: 'Menampilkan semua transaksi servis' })
  getAllServis() {
    return firstValueFrom(this.servisClient.send('servis.findAll', {}).pipe(catchError(handleRpcError)));
  }

  @Post('servis')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memesan slot servis kendaraan (Login required)' })
  @ApiBody({
    schema: { example: { kendaraanId: 1, jadwalSlotId: 1, keluhan: 'Ganti oli mesin dan cek rem depan' } },
  })
  createServis(@Request() req: any, @Body() body: any) {
    return firstValueFrom(
      this.servisClient
        .send('servis.create', { ...body, userId: req.user.userId })
        .pipe(catchError(handleRpcError)),
    );
  }

  @Patch('servis/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update status progres & total biaya servis (Khusus Admin)' })
  @ApiBody({
    schema: { example: { statusProgres: 'SELESAI', totalBiaya: 175000 } },
  })
  updateServis(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
    return firstValueFrom(
      this.servisClient.send('servis.update', { id, data: body }).pipe(catchError(handleRpcError)),
    );
  }

  @Get('servis/:id/lengkap')
  @ApiOperation({ summary: 'Komposisi: Menggabungkan data Servis + Kendaraan + Jadwal' })
  async getServisLengkap(@Param('id', ParseIntPipe) id: number) {
    const servis = await firstValueFrom(
      this.servisClient.send('servis.findOne', id).pipe(catchError(handleRpcError)),
    );

    const [kendaraan, jadwal] = await Promise.all([
      firstValueFrom(this.kendaraanClient.send('kendaraan.findOne', servis.kendaraanId).pipe(catchError(handleRpcError))),
      firstValueFrom(this.jadwalClient.send('jadwal.findOne', servis.jadwalSlotId).pipe(catchError(handleRpcError))),
    ]);

    return {
      ...servis,
      detailKendaraan: kendaraan,
      detailJadwal: jadwal,
    };
  }


// ================= SERVIS & KOMPOSISI V2 =================
@Version('2')
@Get('servis/:id/lengkap')
@ApiOperation({ summary: 'Komposisi V2: Detail servis lengkap + format biaya & estimasi' })
async getServisLengkapV2(@Param('id', ParseIntPipe) id: number) {
  const dataV1 = await this.getServisLengkap(id);
  return {
    ...dataV1,
    versiApi: 'v2',
    totalBiayaFormatted: `Rp ${dataV1.totalBiaya.toLocaleString('id-ID')}`,
    estimasiSelesai: `${dataV1.detailJadwal.tanggal} pukul 12:00 WITA`,
  };
}
}