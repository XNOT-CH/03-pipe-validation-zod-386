// รูปร่างของการจองห้อง 1 รายการ
export type Booking = {
  id: number;
  room: string;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

// ข้อมูลตั้งต้น 10 รายการ
export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี',
    date: '2026-12-14', startHour: 9, hours: 2 },
  { id: 2, room: 'R301', bookedBy: 'วิภา แสงทอง',
    date: '2026-12-14', startHour: 13, hours: 3 },
  { id: 3, room: 'R302', bookedBy: 'สมชาย ใจดี',
    date: '2026-12-15', startHour: 10, hours: 1 },
  { id: 4, room: 'R302', bookedBy: 'Somsak Rakdee',
    date: '2026-12-14', startHour: 8, hours: 4 },
  { id: 5, room: 'R401', bookedBy: 'นภา พรมดี',
    date: '2026-12-16', startHour: 14, hours: 2 },
  { id: 6, room: 'R401', bookedBy: 'วิภา แสงทอง',
    date: '2026-12-15', startHour: 9, hours: 3 },
  { id: 7, room: 'R402', bookedBy: 'Somsak Rakdee',
    date: '2026-12-16', startHour: 15, hours: 2 },
  { id: 8, room: 'R402', bookedBy: 'กิตติ ศรีสุข',
    date: '2026-12-17', startHour: 11, hours: 1 },
  { id: 9, room: 'R301', bookedBy: 'นภา พรมดี',
    date: '2026-12-17', startHour: 16, hours: 2 },
  { id: 10, room: 'R302', bookedBy: 'กิตติ ศรีสุข',
    date: '2026-12-18', startHour: 18, hours: 1 },
];
