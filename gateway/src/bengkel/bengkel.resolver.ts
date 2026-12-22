import { Resolver, Query, Args, Int, ObjectType, Field, Float } from '@nestjs/graphql';
import { Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@ObjectType()
class KendaraanGql {
  @Field(() => Int) id: number;
  @Field() platNomor: string;
  @Field() merk: string;
  @Field() tipe: string;
  @Field(() => Int) tahun: number;
}

@ObjectType()
class JadwalGql {
  @Field(() => Int) id: number;
  @Field() tanggal: string;
  @Field() jamMulai: string;
  @Field() status: string;
}

@ObjectType()
class ServisLengkapGql {
  @Field(() => Int) id: number;
  @Field() keluhan: string;
  @Field() statusProgres: string;
  @Field(() => Float) totalBiaya: number;
  @Field(() => KendaraanGql, { nullable: true }) detailKendaraan?: KendaraanGql;
  @Field(() => JadwalGql, { nullable: true }) detailJadwal?: JadwalGql;
}

@Resolver(() => ServisLengkapGql)
export class BengkelResolver {
  constructor(
    @Inject('KENDARAAN_SERVICE') private kendaraanClient: ClientProxy,
    @Inject('JADWAL_SERVICE') private jadwalClient: ClientProxy,
    @Inject('SERVIS_SERVICE') private servisClient: ClientProxy,
  ) {}

  @Query(() => ServisLengkapGql, { name: 'servisLengkap' })
  async getServisLengkap(@Args('id', { type: () => Int }) id: number) {
    const servis = await firstValueFrom(this.servisClient.send('servis.findOne', id));
    const [detailKendaraan, detailJadwal] = await Promise.all([
      firstValueFrom(this.kendaraanClient.send('kendaraan.findOne', servis.kendaraanId)),
      firstValueFrom(this.jadwalClient.send('jadwal.findOne', servis.jadwalSlotId)),
    ]);
    return { ...servis, detailKendaraan, detailJadwal };
  }
}