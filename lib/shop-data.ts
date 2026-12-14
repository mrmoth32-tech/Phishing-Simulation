// Products for the fake online shop.
// Photos go in public/products/ (p1.jpg ... p8.jpg). If a photo is missing,
// the card shows an icon box instead, so the page never looks broken.

export type Product = {
  id: string;
  name: string;
  price: number;
  oldPrice: number; // crossed-out price, discount badge is calculated from it
  rating: number;
  sold: number;
  flashPct?: number; // only for flash sale products: how much is already sold
  image: string;
  icon:
  | "headphones"
  | "watch"
  | "shirt"
  | "backpack"
  | "mouse"
  | "battery"
  | "coffee"
  | "shoes";
};

export const PRODUCTS: Product[] = [
  // ── Flash sale (first 4)
  { id: "p1", name: "หูฟังบลูทูธ ตัดเสียงรบกวน แบตอึด 40 ชม.", price: 1290, oldPrice: 1990, rating: 4.8, sold: 3420, flashPct: 85, image: "/products/p1.jpg", icon: "headphones" },
  { id: "p2", name: "นาฬิกาสมาร์ตวอทช์ กันน้ำ วัดหัวใจ", price: 1890, oldPrice: 2900, rating: 4.7, sold: 2105, flashPct: 62, image: "/products/p2.jpg", icon: "watch" },
  { id: "p3", name: "เสื้อยืดคอตตอน 100% ใส่สบาย ไม่ย้วย", price: 199, oldPrice: 349, rating: 4.6, sold: 8760, flashPct: 93, image: "/products/p3.jpg", icon: "shirt" },
  { id: "p4", name: "กระเป๋าเป้กันน้ำ จุของได้เยอะ", price: 590, oldPrice: 890, rating: 4.8, sold: 1530, flashPct: 41, image: "/products/p4.jpg", icon: "backpack" },
  // ── Recommended
  { id: "p5", name: "เมาส์ไร้สาย เสียงคลิกเบา ใช้ได้ 2 โหมด", price: 459, oldPrice: 690, rating: 4.9, sold: 4210, image: "/products/p5.jpg", icon: "mouse" },
  { id: "p6", name: "พาวเวอร์แบงก์ 20,000 mAh ชาร์จเร็ว", price: 699, oldPrice: 1190, rating: 4.7, sold: 5980, image: "/products/p6.jpg", icon: "battery" },
  { id: "p7", name: "แก้วเก็บอุณหภูมิ 600 ml ร้อนเย็นนาน 12 ชม.", price: 349, oldPrice: 590, rating: 4.5, sold: 2890, image: "/products/p7.jpg", icon: "coffee" },
  { id: "p8", name: "รองเท้าวิ่งน้ำหนักเบา พื้นนุ่ม", price: 1490, oldPrice: 2490, rating: 4.6, sold: 1175, image: "/products/p8.jpg", icon: "shoes" },
];
