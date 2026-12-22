// src/servis/servis.controller.ts
import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ServisService } from './servis.service';

@Controller()
export class ServisController {
  constructor(private readonly servisService: ServisService) {}

  @MessagePattern('servis.findAll')
  findAll() {
    return this.servisService.findAll();
  }

  @MessagePattern('servis.findOne')
  findOne(@Payload() id: number) {
    return this.servisService.findOne(Number(id));
  }

  @MessagePattern('servis.create')
  create(@Payload() dto: any) {
    return this.servisService.create(dto);
  }

  @MessagePattern('servis.update')
  update(@Payload() payload: { id: number; data: any }) {
    return this.servisService.update(Number(payload.id), payload.data);
  }

  @MessagePattern('servis.remove')
  remove(@Payload() id: number) {
    return this.servisService.remove(Number(id));
  }
}