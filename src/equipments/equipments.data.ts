// รูปร่างของอุปกรณ์ 1 ชิ้น
export type Equipment = {
  id: number;
  name: string;
  type: string;
  status: string;
  pricePerDay: number;
  year: number;
};

// ค่าที่โจทย์อนุญาตให้ใช้
export const TYPES = ['camera', 'laptop', 'sensor', 'projector'];
export const STATUSES = ['available', 'borrowed', 'repair'];

// ข้อมูลตั้งต้น 10 รายการ
export const equipments: Equipment[] = [
  { id: 1, name: 'กล้องดิจิทัล DSLR', type: 'camera',
    status: 'available', pricePerDay: 300, year: 2563 },
  { id: 2, name: 'กล้องวิดีโอ 4K', type: 'camera',
    status: 'borrowed', pricePerDay: 500, year: 2566 },
  { id: 3, name: 'โน้ตบุ๊กสำหรับงานกราฟิก', type: 'laptop',
    status: 'available', pricePerDay: 400, year: 2565 },
  { id: 4, name: 'โน้ตบุ๊กสำหรับเขียนโปรแกรม', type: 'laptop',
    status: 'repair', pricePerDay: 350, year: 2562 },
  { id: 5, name: 'เซนเซอร์วัดอุณหภูมิ', type: 'sensor',
    status: 'available', pricePerDay: 50, year: 2564 },
  { id: 6, name: 'เซนเซอร์วัดความชื้น', type: 'sensor',
    status: 'borrowed', pricePerDay: 50, year: 2564 },
  { id: 7, name: 'เซนเซอร์ตรวจจับการเคลื่อนไหว', type: 'sensor',
    status: 'available', pricePerDay: 80, year: 2567 },
  { id: 8, name: 'โปรเจกเตอร์ห้องเรียน', type: 'projector',
    status: 'available', pricePerDay: 600, year: 2561 },
  { id: 9, name: 'โปรเจกเตอร์พกพา', type: 'projector',
    status: 'borrowed', pricePerDay: 450, year: 2568 },
  { id: 10, name: 'กล้องแอคชันกันน้ำ', type: 'camera',
    status: 'repair', pricePerDay: 250, year: 2569 },
];
