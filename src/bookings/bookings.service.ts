import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings } from './bookings.data.js';

@Injectable()
export class BookingsService {
  // คัดลอกข้อมูลตั้งต้นมาเก็บไว้
  private items: Booking[] = [...bookings];
  // รหัสของรายการถัดไปที่จะสร้าง
  private nextId = 11;

  // อ่านรายการทั้งหมด + กรอง + แบ่งหน้า
  findAll(room: string | undefined, date: string | undefined, page: number, limit: number) {
    let filtered = this.items;

    // ถ้าส่ง room มา ให้กรองตามห้อง
    if (room) {
      filtered = filtered.filter((b) => b.room === room);
    }
    // ถ้าส่ง date มา ให้กรองตามวันที่ (ส่งมาทั้งคู่ก็กรองทั้งสองเงื่อนไข)
    if (date) {
      filtered = filtered.filter((b) => b.date === date);
    }

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  // ค้นหาจากชื่อผู้จอง โดยไม่สนตัวพิมพ์ใหญ่เล็ก
  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((b) => b.bookedBy.toLowerCase().includes(k));
  }

  // อ่านรายตัว ถ้าไม่เจอให้ตอบ 404
  findOne(id: number): Booking {
    const item = this.items.find((b) => b.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return item;
  }

  // สร้างรายการใหม่
  create(input: Omit<Booking, 'id'>): Booking {
    const item: Booking = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  // แก้ไขเฉพาะช่องที่ส่งมา
  update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  // ลบรายการ
  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
