import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { STATUSES, TYPES } from './equipments.data.js';

const MAX_LIMIT = 50;

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  // GET /v1/equipments?type=&status=&page=&limit=
  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    // type หรือ status ที่ส่งมาไม่อยู่ในรายการ ให้ตอบ 400
    if (type && !TYPES.includes(type)) {
      throw new BadRequestException(`type ต้องเป็น ${TYPES.join(', ')}`);
    }
    if (status && !STATUSES.includes(status)) {
      throw new BadRequestException(`status ต้องเป็น ${STATUSES.join(', ')}`);
    }

    // แปลง page และ limit เป็นตัวเลข แล้วตรวจขอบเขต
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    return this.equipmentsService.findAll(type, status, pageNumber, limitNumber);
  }

  // GET /v1/equipments/search?q=   (ต้องอยู่ก่อน :id เสมอ)
  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q) };
  }

  // GET /v1/equipments/3
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  // POST /v1/equipments  ได้ 201
  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    return this.equipmentsService.create(dto);
  }

  // PATCH /v1/equipments/3  ได้ 200
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEquipmentDto) {
    return this.equipmentsService.update(id, dto);
  }

  // DELETE /v1/equipments/3  ได้ 204 ไม่มี body
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}
