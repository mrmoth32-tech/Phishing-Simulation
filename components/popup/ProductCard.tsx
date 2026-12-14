"use client";

import { useState } from "react";
import {
  Headphones,
  Watch,
  Shirt,
  Backpack,
  Mouse,
  BatteryCharging,
  Coffee,
  Footprints,
  Star,
} from "lucide-react";
import type { Product } from "@/lib/shop-data";

const ICONS: Record<Product["icon"], typeof Headphones> = {
  headphones: Headphones,
  watch: Watch,
  shirt: Shirt,
  backpack: Backpack,
  mouse: Mouse,
  battery: BatteryCharging,
  coffee: Coffee,
  shoes: Footprints,
};

type Props = {
  product: Product;
  flash?: boolean;
  onAdd: () => void;
};

const baht = (n: number) => `฿${n.toLocaleString("en-US")}`;

export default function ProductCard({ product, flash = false, onAdd }: Props) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = ICONS[product.icon];
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);

  return (
    <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-sm">
      {/* Photo */}
      <div className="relative aspect-square bg-[#F1F3F4]">
        {!imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#E8F5F2]">
            <Icon size={48} className="text-[#0E8F7E]" />
          </div>
        )}

        <span className="absolute left-0 top-2 rounded-r bg-[#D93025] px-2 py-0.5 text-xs font-bold text-white">
          -{discount}%
        </span>
        {product.price >= 499 && (
          <span className="absolute bottom-2 left-2 rounded bg-[#0E8F7E] px-1.5 py-0.5 text-[10px] font-medium text-white">
            ส่งฟรี
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-3">
        <p className="line-clamp-2 min-h-[2.5rem] text-sm leading-5 text-[#202124]">
          {product.name}
        </p>

        <div className="mt-1 flex items-center gap-1 text-xs text-[#5F6368]">
          <Star size={12} className="fill-[#F4B400] text-[#F4B400]" />
          <span>{product.rating.toFixed(1)}</span>
          {!flash && <span>· ขายแล้ว {product.sold.toLocaleString("en-US")}</span>}
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-[#D93025]">{baht(product.price)}</span>
          <span className="text-xs text-[#9AA0A6] line-through">{baht(product.oldPrice)}</span>
        </div>

        {flash && product.flashPct != null && (
          <div className="mt-2">
            <div className="h-3 w-full overflow-hidden rounded-full bg-[#FFE0DC]">
              <div
                className="h-full rounded-full bg-[#D93025]"
                style={{ width: `${product.flashPct}%` }}
              />
            </div>
            <p className="mt-0.5 text-[10px] font-medium text-[#D93025]">
              ขายแล้ว {product.flashPct}%
            </p>
          </div>
        )}

        <button
          onClick={onAdd}
          className="mt-3 rounded bg-[#0E8F7E] py-2 text-sm font-medium text-white hover:bg-[#0B7566]"
        >
          ใส่ตะกร้า
        </button>
      </div>
    </div>
  );
}
