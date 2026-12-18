import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  ParseIntPipe,
  HttpCode,
} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateBookingSchema,
  UpdateBookingSchema,
  QueryBookingsSchema,
  SearchBookingsSchema,
  type CreateBookingDto,
  type UpdateBookingDto,
  type QueryBookingsDto,
  type SearchBookingsDto,
} from './schemas/booking.schema.js';
@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}
  // GET /v1/bookings?room=&date=&page=&limit=
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryBookingsSchema)) query: QueryBookingsDto,
  ) {
    return this.bookingsService.findAll(query.room, query.date, query.page, query.limit);
  }
  // GET /v1/bookings/search?q=   (ต้องอยู่ก่อน :id เสมอ)
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchBookingsSchema)) query: SearchBookingsDto,
  ) {
    return { data: this.bookingsService.search(query.q) };
  }
  // GET /v1/bookings/3
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }
  // POST /v1/bookings  ได้ 201
  @Post()
  create(@Body(new ZodValidationPipe(CreateBookingSchema)) dto: CreateBookingDto) {
    return this.bookingsService.create(dto);
  }
  // PATCH /v1/bookings/3  ได้ 200
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookingSchema)) dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, dto);
  }
  // DELETE /v1/bookings/3  ได้ 204 ไม่มี body
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}
