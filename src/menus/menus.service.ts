import { Injectable, NotFoundException } from '@nestjs/common';
import { Menu, menus } from './menus.data.js';

@Injectable()
export class MenusService {
  // คัดลอกข้อมูลตั้งต้นมาเก็บไว้
  private items: Menu[] = [...menus];
  // รหัสของรายการถัดไปที่จะสร้าง
  private nextId = 11;

  // อ่านรายการทั้งหมด + กรอง + แบ่งหน้า
  findAll(shop: string | undefined, maxPrice: number | undefined, page: number, limit: number) {
    let filtered = this.items;

    // ถ้าส่ง shop มา ให้กรองเฉพาะร้านนั้น
    if (shop) {
      filtered = filtered.filter((m) => m.shop === shop);
    }
    // ถ้าส่ง maxPrice มา ให้กรองเฉพาะราคาไม่เกิน maxPrice (ส่งมาทั้งคู่ก็กรองทั้งสองเงื่อนไข)
    if (maxPrice !== undefined) {
      filtered = filtered.filter((m) => m.price <= maxPrice);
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

  // ค้นหาจากชื่ออาหารและชื่อร้าน โดยไม่สนตัวพิมพ์ใหญ่เล็ก
  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((m) => {
      const text = `${m.name} ${m.shop}`.toLowerCase();
      return text.includes(k);
    });
  }

  // อ่านรายตัว ถ้าไม่เจอให้ตอบ 404
  findOne(id: number): Menu {
    const item = this.items.find((m) => m.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    }
    return item;
  }

  // สร้างรายการใหม่
  create(input: Omit<Menu, 'id'>): Menu {
    const item: Menu = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  // แก้ไขเฉพาะช่องที่ส่งมา
  update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu {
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
