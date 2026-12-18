import { Injectable, NotFoundException } from '@nestjs/common';
import { Equipment, equipments } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  // คัดลอกข้อมูลตั้งต้นมาเก็บไว้
  private items: Equipment[] = [...equipments];
  // รหัสของรายการถัดไปที่จะสร้าง
  private nextId = 11;

  // อ่านรายการทั้งหมด + กรอง + แบ่งหน้า
  findAll(type: string | undefined, status: string | undefined, page: number, limit: number) {
    let filtered = this.items;

    // ถ้าส่ง type มา ให้กรองตาม type
    if (type) {
      filtered = filtered.filter((e) => e.type === type);
    }
    // ถ้าส่ง status มา ให้กรองตาม status (ส่งมาทั้งคู่ก็กรองทั้งสองเงื่อนไข)
    if (status) {
      filtered = filtered.filter((e) => e.status === status);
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

  // ค้นหาจากชื่อ โดยไม่สนตัวพิมพ์ใหญ่เล็ก
  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((e) => e.name.toLowerCase().includes(k));
  }

  // อ่านรายตัว ถ้าไม่เจอให้ตอบ 404
  findOne(id: number): Equipment {
    const item = this.items.find((e) => e.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return item;
  }

  // สร้างรายการใหม่
  create(input: Omit<Equipment, 'id'>): Equipment {
    const item: Equipment = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  // แก้ไขเฉพาะช่องที่ส่งมา
  update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment {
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
