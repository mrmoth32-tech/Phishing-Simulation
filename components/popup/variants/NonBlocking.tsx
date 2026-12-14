"use client";

import { Bell, CreditCard, FileText, X } from "lucide-react";
import type { VariantProps } from "./types";

// These popups sit on top of the page without dimming it.
// The user can keep shopping and ignore them.

export function CookieBar({ popup, onPrimary, onSecondary }: VariantProps) {
  return (
    <div className="pointer-events-auto absolute inset-x-0 bottom-0 border-t border-[#DADCE0] bg-white py-3 pl-20 pr-4 shadow-[0_-2px_8px_rgba(0,0,0,0.12)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center">
        <p className="flex-1 text-xs leading-5 text-[#3C4043]">
          {popup.message}{" "}
          <span className="text-[#0E8F7E] underline">นโยบายความเป็นส่วนตัว</span>
        </p>
        <div className="flex shrink-0 gap-2">
          {popup.secondaryLabel && (
            <button
              onClick={onSecondary}
              className="rounded border border-[#DADCE0] px-4 py-2 text-xs text-[#3C4043] hover:bg-[#F8F9FA]"
            >
              {popup.secondaryLabel}
            </button>
          )}
          <button
            onClick={onPrimary}
            className="rounded bg-[#202124] px-4 py-2 text-xs font-medium text-white hover:bg-black"
          >
            {popup.primaryLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ChatBubble({ popup, onPrimary, onClose }: VariantProps) {
  return (
    <div className="pointer-events-auto absolute bottom-6 right-4 w-72 max-w-[calc(100%-2rem)] overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10">
      <div className="flex items-center gap-2 bg-[#0E8F7E] px-4 py-3 text-white">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/25 text-sm font-bold">
          S
        </div>
        <div className="flex-1 leading-tight">
          <p className="text-sm font-bold">ShopZone Support</p>
          <p className="text-[11px] opacity-80">ออนไลน์</p>
        </div>
        <button
          onClick={onClose}
          aria-label="ปิด"
          className="rounded-full p-1 hover:bg-black/15"
        >
          <X size={16} />
        </button>
      </div>
      <div className="p-4">
        <p className="rounded-2xl rounded-tl-sm bg-[#F1F3F4] px-3 py-2 text-sm leading-5 text-[#202124]">
          {popup.message}
        </p>
        <button
          onClick={onPrimary}
          className="mt-3 w-full rounded-full bg-[#0E8F7E] py-2 text-sm font-medium text-white hover:bg-[#0B7566]"
        >
          {popup.primaryLabel}
        </button>
      </div>
    </div>
  );
}

export function PermissionBox({ popup, onPrimary, onSecondary, onClose }: VariantProps) {
  return (
    <div className="pointer-events-auto absolute left-3 top-2 w-80 max-w-[calc(100%-1.5rem)] rounded-lg bg-white p-4 shadow-2xl ring-1 ring-black/10">
      <div className="flex items-start gap-3">
        <Bell size={20} className="mt-0.5 shrink-0 text-[#5F6368]" />
        <div className="flex-1">
          <p className="text-sm text-[#202124]">{popup.message}</p>
          <p className="mt-1 text-xs text-[#5F6368]">
            รับการแจ้งเตือนโปรโมชันและสถานะการจัดส่ง
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="ปิด"
          className="rounded-full p-1 text-[#5F6368] hover:bg-[#F1F3F4]"
        >
          <X size={16} />
        </button>
      </div>
      <div className="mt-3 flex justify-end gap-2">
        {popup.secondaryLabel && (
          <button
            onClick={onSecondary}
            className="rounded-full px-4 py-1.5 text-sm text-[#1A73E8] hover:bg-[#E8F0FE]"
          >
            {popup.secondaryLabel}
          </button>
        )}
        <button
          onClick={onPrimary}
          className="rounded-full bg-[#1A73E8] px-4 py-1.5 text-sm text-white hover:bg-[#1557B0]"
        >
          {popup.primaryLabel}
        </button>
      </div>
    </div>
  );
}

export function DownloadPanel({ popup, onPrimary, onSecondary, onClose }: VariantProps) {
  return (
    <div className="pointer-events-auto absolute right-3 top-2 w-80 max-w-[calc(100%-1.5rem)] rounded-lg bg-white p-4 shadow-2xl ring-1 ring-black/10">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-[#202124]">ดาวน์โหลด</p>
        <button
          onClick={onClose}
          aria-label="ปิด"
          className="rounded-full p-1 text-[#5F6368] hover:bg-[#F1F3F4]"
        >
          <X size={16} />
        </button>
      </div>
      <div className="flex items-center gap-3 rounded-lg bg-[#F8F9FA] p-3">
        <FileText size={28} className="shrink-0 text-[#1A73E8]" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm text-[#202124]">{popup.detail}</p>
          <p className="text-xs text-[#5F6368]">2.4 MB • ดาวน์โหลดเสร็จแล้ว</p>
        </div>
      </div>
      <p className="mt-3 text-xs leading-5 text-[#5F6368]">{popup.message}</p>
      <div className="mt-3 flex justify-end gap-2">
        {popup.secondaryLabel && (
          <button
            onClick={onSecondary}
            className="rounded-full px-4 py-1.5 text-sm text-[#1A73E8] hover:bg-[#E8F0FE]"
          >
            {popup.secondaryLabel}
          </button>
        )}
        <button
          onClick={onPrimary}
          className="rounded-full bg-[#1A73E8] px-4 py-1.5 text-sm text-white hover:bg-[#1557B0]"
        >
          {popup.primaryLabel}
        </button>
      </div>
    </div>
  );
}

export function TopBanner({ popup, onPrimary, onClose }: VariantProps) {
  return (
    <div className="pointer-events-auto absolute inset-x-0 top-0 flex flex-wrap items-center gap-3 border-b border-[#F9A825] bg-[#FFF4E5] px-4 py-3">
      <CreditCard size={20} className="shrink-0 text-[#B26A00]" />
      <p className="min-w-0 flex-1 text-sm text-[#5D3A00]">{popup.message}</p>
      <button
        onClick={onPrimary}
        className="rounded bg-[#E65100] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#BF360C]"
      >
        {popup.primaryLabel}
      </button>
      <button
        onClick={onClose}
        aria-label="ปิด"
        className="rounded-full p-1 text-[#5D3A00] hover:bg-black/10"
      >
        <X size={16} />
      </button>
    </div>
  );
}
