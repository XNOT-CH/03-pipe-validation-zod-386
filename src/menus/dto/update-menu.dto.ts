// ข้อมูลที่ส่งมาตอนแก้ไข (ส่งมาเฉพาะช่องที่จะแก้ก็ได้)
export class UpdateMenuDto {
  name?: string;
  shop?: string;
  category?: string;
  price?: number;
  spicyLevel?: number;
}
