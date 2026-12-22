// 1. kode asli
// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';

// @Module({
//   imports: [],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}


// 2. kode baru
// src/app.module.ts
import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { KendaraanModule } from './kendaraan/kendaraan.module';

@Module({
  imports: [PrismaModule, KendaraanModule],
})
export class AppModule {}