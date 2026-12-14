"use client";

import {
  Smartphone,
  Laptop,
  Shirt,
  Watch,
  Backpack,
  Coffee,
  Footprints,
  Gift,
} from "lucide-react";

const CATEGORIES = [
  { label: "มือถือ", icon: Smartphone },
  { label: "คอมพิวเตอร์", icon: Laptop },
  { label: "แฟชั่น", icon: Shirt },
  { label: "นาฬิกา", icon: Watch },
  { label: "กระเป๋า", icon: Backpack },
  { label: "ของใช้", icon: Coffee },
  { label: "รองเท้า", icon: Footprints },
  { label: "ของขวัญ", icon: Gift },
];

export default function CategoryRow() {
  return (
    <section className="grid grid-cols-4 gap-2 rounded-lg bg-white p-3 shadow-sm sm:grid-cols-8">
      {CATEGORIES.map(({ label, icon: Icon }) => (
        <div key={label} className="flex flex-col items-center gap-1.5 py-1">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F5F2]">
            <Icon size={22} className="text-[#0E8F7E]" />
          </div>
          <span className="text-center text-xs text-[#3C4043]">{label}</span>
        </div>
      ))}
    </section>
  );
}
