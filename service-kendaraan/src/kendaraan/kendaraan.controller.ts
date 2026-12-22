import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { KendaraanService } from './kendaraan.service';

@Controller()
export class KendaraanController {
  constructor(private readonly kendaraanService: KendaraanService) {}

  @MessagePattern('kendaraan.findAll')
  findAll() {
    return this.kendaraanService.findAll();
  }

  @MessagePattern('kendaraan.findOne')
  findOne(@Payload() id: number) {
    return this.kendaraanService.findOne(Number(id));
  }

  @MessagePattern('kendaraan.create')
  create(@Payload() dto: any) {
    return this.kendaraanService.create(dto);
  }

  @MessagePattern('kendaraan.update')
  update(@Payload() payload: { id: number; data: any }) {
    return this.kendaraanService.update(Number(payload.id), payload.data);
  }

  @MessagePattern('kendaraan.remove')
  remove(@Payload() id: number) {
    return this.kendaraanService.remove(Number(id));
  }
}