"use client";

import { ShoppingBag, Search, ShoppingCart } from "lucide-react";

const CATEGORIES = [
  "ทั้งหมด",
  "อุปกรณ์อิเล็กทรอนิกส์",
  "แฟชั่น",
  "กีฬาและกลางแจ้ง",
  "บ้านและสวน",
  "ความงาม",
];

const HOT = ["หูฟังบลูทูธ", "เสื้อยืด", "พาวเวอร์แบงก์", "รองเท้าวิ่ง", "สมาร์ตวอทช์"];

export default function ShopHeader({ cartCount }: { cartCount: number }) {
  return (
    <header className="sticky top-0 z-20 bg-white shadow-sm">
      {/* Top strip */}
      <div className="bg-[#0E8F7E] px-4 py-1.5 text-xs text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span>จัดส่งฟรีเมื่อซื้อครบ 499 บาท</span>
          <span className="hidden gap-4 sm:flex">
            <span>ดาวน์โหลดแอป</span>
            <span>ช่วยเหลือ</span>
            <span>ลงทะเบียน</span>
            <span>เข้าสู่ระบบ</span>
          </span>
        </div>
      </div>

      {/* Logo, search, cart */}
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <div className="flex shrink-0 items-center gap-2 text-[#0E8F7E]">
          <ShoppingBag size={28} />
          <span className="hidden text-xl font-bold sm:inline">ShopZone</span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex h-10 items-center gap-2 rounded border-2 border-[#0E8F7E] px-3">
            <Search size={18} className="shrink-0 text-[#9AA0A6]" />
            <input
              placeholder="ค้นหาสินค้า แบรนด์ และร้านค้า"
              className="min-w-0 flex-1 bg-transparent text-base text-[#202124] outline-none"
            />
          </div>
          <p className="mt-1 hidden truncate text-xs text-[#9AA0A6] sm:block">
            {HOT.join("  ·  ")}
          </p>
        </div>

        <div className="relative shrink-0 p-2">
          <ShoppingCart size={24} className="text-[#3C4043]" />
          {cartCount > 0 && (
            <span className="absolute right-0 top-0 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D93025] px-1 text-[11px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </div>
      </div>

      {/* Categories */}
      <nav className="mx-auto flex max-w-6xl gap-5 overflow-x-auto whitespace-nowrap px-4 pb-2 text-sm text-[#5F6368]">
        {CATEGORIES.map((c, i) => (
          <span key={c} className={i === 0 ? "font-bold text-[#0E8F7E]" : ""}>
            {c}
          </span>
        ))}
      </nav>
    </header>
  );
}
