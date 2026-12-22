// src/servis/servis.module.ts
import { Module } from '@nestjs/common';
import { ServisService } from './servis.service';
import { ServisController } from './servis.controller';

@Module({
  controllers: [ServisController],
  providers: [ServisService],
})
export class ServisModule {}