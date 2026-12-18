// ข้อมูลที่ต้องส่งมาตอนสร้างอุปกรณ์ใหม่ (ต้องครบทุกช่อง ไม่มี id)
export class CreateEquipmentDto {
  name: string;
  type: string;
  status: string;
  pricePerDay: number;
  year: number;
}
