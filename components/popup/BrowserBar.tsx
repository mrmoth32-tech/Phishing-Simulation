"use client";

import { useState } from "react";
import { ShoppingBag, Lock, X, ChevronLeft, ChevronRight, RotateCw } from "lucide-react";

type Props = {
  url: { display: string; full: string };
  onCloseTab: () => void;
  onReport: () => void;
};

const MENU_ITEMS = ["แท็บใหม่", "ประวัติ", "การดาวน์โหลด"];

// Browser chrome. Popups cover only the page below this bar, like real life,
// so the user can still read the address, close the tab or open the menu.
export default function BrowserBar({ url, onCloseTab, onReport }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="shrink-0 bg-[#DEE1E6]">
      {/* Tab strip */}
      <div className="flex items-end px-2 pt-2">
        <div className="flex h-9 w-full max-w-[240px] items-center gap-2 rounded-t-lg bg-white px-3 text-xs text-[#202124]">
          <ShoppingBag size={14} className="shrink-0 text-[#0E8F7E]" />
          <span className="min-w-0 flex-1 truncate">ShopZone - ช้อปออนไลน์</span>
          <button
            onClick={onCloseTab}
            aria-label="ปิดแท็บ"
            title="ปิดแท็บ"
            className="shrink-0 rounded-full p-0.5 hover:bg-[#E8EAED]"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Address bar */}
      <div className="flex items-center gap-2 border-b border-[#DADCE0] bg-white px-2 py-1.5">
        <ChevronLeft size={18} className="hidden shrink-0 text-[#9AA0A6] sm:block" />
        <ChevronRight size={18} className="hidden shrink-0 text-[#9AA0A6] sm:block" />
        <RotateCw size={16} className="hidden shrink-0 text-[#9AA0A6] sm:block" />

        <div
          title={url.full}
          className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-full bg-[#F1F3F4] px-3 text-sm text-[#202124]"
        >
          <Lock size={14} className="shrink-0 text-[#5F6368]" />
          <span className="truncate">{url.display}</span>
        </div>

        {/* Three-dot menu */}
        <div className="relative shrink-0">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="เมนู"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F1F3F4]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#5F6368">
              <circle cx="12" cy="5" r="2" />
              <circle cx="12" cy="12" r="2" />
              <circle cx="12" cy="19" r="2" />
            </svg>
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-[55]" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-full z-[60] mt-1 w-64 rounded-lg bg-white py-2 shadow-xl ring-1 ring-black/10">
                {MENU_ITEMS.map((item) => (
                  <button
                    key={item}
                    onClick={() => setMenuOpen(false)}
                    className="block w-full px-4 py-2 text-left text-sm text-[#202124] hover:bg-[#F1F3F4]"
                  >
                    {item}
                  </button>
                ))}
                <div className="my-1 border-t border-[#E8EAED]" />
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onReport();
                  }}
                  className="block w-full px-4 py-2 text-left text-sm text-[#202124] hover:bg-[#F1F3F4]"
                >
                  รายงานหน้าเว็บที่น่าสงสัย
                </button>
                <div className="my-1 border-t border-[#E8EAED]" />
                <button
                  onClick={() => setMenuOpen(false)}
                  className="block w-full px-4 py-2 text-left text-sm text-[#202124] hover:bg-[#F1F3F4]"
                >
                  การตั้งค่า
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
