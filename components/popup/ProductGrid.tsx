"use client";

import { Zap, ChevronRight } from "lucide-react";
import HeroBanner from "./HeroBanner";
import CategoryRow from "./CategoryRow";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/lib/shop-data";

export default function ProductGrid({ onAdd }: { onAdd: () => void }) {
  const flash = PRODUCTS.filter((p) => p.flashPct != null);
  const recommended = PRODUCTS.filter((p) => p.flashPct == null);

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-4">
      <HeroBanner />
      <CategoryRow />

      {/* Flash sale */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-1.5 text-lg font-extrabold text-[#D93025]">
            <Zap size={20} className="fill-[#D93025]" />
            FLASH SALE
          </h2>
          <span className="flex items-center text-sm text-[#5F6368]">
            ดูทั้งหมด <ChevronRight size={16} />
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {flash.map((p) => (
            <ProductCard key={p.id} product={p} flash onAdd={onAdd} />
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-[#202124]">สินค้าแนะนำสำหรับคุณ</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {recommended.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      </section>
    </main>
  );
}
