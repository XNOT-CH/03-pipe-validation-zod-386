// ข้อมูลที่ส่งมาตอนแก้ไข (ส่งมาเฉพาะช่องที่จะแก้ก็ได้)
export class UpdateEquipmentDto {
  name?: string;
  type?: string;
  status?: string;
  pricePerDay?: number;
  year?: number;
}
