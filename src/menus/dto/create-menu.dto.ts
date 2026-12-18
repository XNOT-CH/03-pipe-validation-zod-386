// ข้อมูลที่ต้องส่งมาตอนสร้างเมนูใหม่ (ต้องครบทุกช่อง ไม่มี id)
export class CreateMenuDto {
  name: string;
  shop: string;
  category: string;
  price: number;
  spicyLevel: number;
}
