// รูปร่างของเมนูอาหาร 1 รายการ
export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: string;
  price: number;
  spicyLevel: number;
};

// ข้อมูลตั้งต้น 10 รายการ
export const menus: Menu[] = [
  { id: 1, name: 'ข้าวผัดกะเพราไก่', shop: 'ร้านป้าแดง',
    category: 'rice', price: 45, spicyLevel: 3 },
  { id: 2, name: 'ข้าวมันไก่', shop: 'ร้านเฮียตี๋',
    category: 'rice', price: 40, spicyLevel: 0 },
  { id: 3, name: 'ข้าวหมูกระเทียม', shop: 'ร้านป้าแดง',
    category: 'rice', price: 45, spicyLevel: 1 },
  { id: 4, name: 'ก๋วยเตี๋ยวต้มยำ', shop: 'ร้านลุงชัย',
    category: 'noodle', price: 50, spicyLevel: 4 },
  { id: 5, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'ร้านเฮียตี๋',
    category: 'noodle', price: 55, spicyLevel: 0 },
  { id: 6, name: 'ผัดไทยกุ้งสด', shop: 'ร้านลุงชัย',
    category: 'noodle', price: 60, spicyLevel: 2 },
  { id: 7, name: 'ชาเย็น', shop: 'Coffee Corner',
    category: 'drink', price: 25, spicyLevel: 0 },
  { id: 8, name: 'Americano เย็น', shop: 'Coffee Corner',
    category: 'drink', price: 45, spicyLevel: 0 },
  { id: 9, name: 'บัวลอยไข่หวาน', shop: 'ร้านขนมแม่มาลี',
    category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 10, name: 'ข้าวเหนียวมะม่วง', shop: 'ร้านขนมแม่มาลี',
    category: 'dessert', price: 60, spicyLevel: 0 },
];
