"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

// Sale banner with a real, ticking countdown (normal for a shop)
export default function HeroBanner() {
  const [left, setLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const t = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  const h = Math.floor(left / 3600);
  const m = Math.floor((left % 3600) / 60);
  const s = left % 60;

  return (
    <section className="relative overflow-hidden rounded-lg bg-[#0E8F7E] px-6 py-7 text-white">
      {/* Decoration */}
      <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-white/10" />
      <div className="absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-white/10" />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium tracking-widest text-[#FFE082]">มหกรรมลดแรงสิ้นปี</p>
          <h1 className="text-5xl font-extrabold leading-tight sm:text-6xl">12.12</h1>
          <p className="mt-1 text-sm opacity-90">ลดสูงสุด 50% + ส่งฟรีเมื่อซื้อครบ 499 บาท</p>
        </div>

        <div>
          <p className="mb-1.5 text-xs opacity-90">แฟลชเซลล์ สิ้นสุดใน</p>
          <div className="flex items-center gap-1.5">
            {[h, m, s].map((v, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className="flex h-10 w-11 items-center justify-center rounded bg-[#202124] text-lg font-bold tabular-nums">
                  {pad(v)}
                </span>
                {i < 2 && <span className="font-bold">:</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
