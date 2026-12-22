// src/jadwal/jadwal.controller.ts
import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { JadwalService } from './jadwal.service';

@Controller()
export class JadwalController {
  constructor(private readonly jadwalService: JadwalService) {}

  @MessagePattern('jadwal.findAll')
  findAll() {
    return this.jadwalService.findAll();
  }

  @MessagePattern('jadwal.findOne')
  findOne(@Payload() id: number) {
    return this.jadwalService.findOne(Number(id));
  }

  @MessagePattern('jadwal.create')
  create(@Payload() dto: any) {
    return this.jadwalService.create(dto);
  }

  @MessagePattern('jadwal.update')
  update(@Payload() payload: { id: number; data: any }) {
    return this.jadwalService.update(Number(payload.id), payload.data);
  }

  @MessagePattern('jadwal.remove')
  remove(@Payload() id: number) {
    return this.jadwalService.remove(Number(id));
  }
}