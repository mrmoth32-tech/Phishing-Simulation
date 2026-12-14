"use client";

import { Lock, ShieldAlert, X } from "lucide-react";
import type { VariantProps } from "./types";

// ── Small browser window with its own address bar (hover the address to see the full URL)
export function BrowserWindow({ popup, onPrimary, onClose }: VariantProps) {
  return (
    <div className="w-full overflow-hidden rounded-md bg-white shadow-2xl ring-1 ring-black/30">
      {/* Title bar */}
      <div className="flex items-center bg-[#E8EAED] pl-3 text-xs text-[#202124]">
        <span className="flex-1 truncate py-2">PayPal - เข้าสู่ระบบ</span>
        <span className="px-3 py-2 text-[#5F6368]">—</span>
        <span className="px-3 py-2">
          <span className="inline-block h-2.5 w-2.5 border border-[#5F6368]" />
        </span>
        <button
          onClick={onClose}
          aria-label="ปิดหน้าต่าง"
          className="px-3 py-2 hover:bg-[#E81123] hover:text-white"
        >
          <X size={14} />
        </button>
      </div>

      {/* Address bar */}
      <div className="border-b border-[#DADCE0] bg-white px-3 py-1.5">
        <div
          title={popup.url?.full}
          className="flex h-7 min-w-0 items-center gap-2 rounded-full bg-[#F1F3F4] px-3 text-xs text-[#202124]"
        >
          <Lock size={12} className="shrink-0 text-[#5F6368]" />
          <span className="truncate">{popup.url?.display}</span>
        </div>
      </div>

      {/* Page */}
      <div className="px-6 py-6 text-center">
        <p className="text-2xl font-extrabold italic">
          <span className="text-[#003087]">Pay</span>
          <span className="text-[#009CDE]">Pal</span>
        </p>
        <p className="mt-4 text-sm text-[#3C4043]">{popup.message}</p>
        <p className="mt-1 text-2xl font-bold text-[#202124]">฿1,290.00</p>
        <button
          onClick={onPrimary}
          className="mt-5 w-full rounded-full bg-[#0070BA] py-3 text-sm font-bold text-white hover:bg-[#005EA6]"
        >
          {popup.primaryLabel}
        </button>
      </div>
    </div>
  );
}

// ── Windows style permission dialog
export function SystemDialog({ popup, onPrimary, onSecondary }: VariantProps) {
  return (
    <div className="w-full overflow-hidden rounded-sm bg-white shadow-2xl ring-1 ring-black/30">
      <div className="flex items-center gap-2 bg-[#0B5CAD] px-4 py-2 text-white">
        <ShieldAlert size={18} className="shrink-0" />
        <span className="text-sm">การควบคุมบัญชีผู้ใช้</span>
      </div>
      <div className="px-5 py-5">
        <p className="text-base leading-6 text-[#1A3A6B]">{popup.message}</p>
        {popup.detail && (
          <p className="mt-4 whitespace-pre-line text-xs leading-5 text-[#3C4043]">
            {popup.detail}
          </p>
        )}
        <p className="mt-4 text-xs text-[#0B5CAD] underline">แสดงรายละเอียดเพิ่มเติม</p>
      </div>
      <div className="flex gap-2 bg-[#F0F0F0] px-4 py-3">
        <button
          onClick={onPrimary}
          className="flex-1 border border-[#ADADAD] bg-[#E1E1E1] py-1.5 text-sm text-[#202124] hover:border-[#0B5CAD] hover:bg-[#E5F1FB]"
        >
          {popup.primaryLabel}
        </button>
        {popup.secondaryLabel && (
          <button
            onClick={onSecondary}
            className="flex-1 border border-[#ADADAD] bg-[#E1E1E1] py-1.5 text-sm text-[#202124] hover:border-[#0B5CAD] hover:bg-[#E5F1FB]"
          >
            {popup.secondaryLabel}
          </button>
        )}
      </div>
    </div>
  );
}
