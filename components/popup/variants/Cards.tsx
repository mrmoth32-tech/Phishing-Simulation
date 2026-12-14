"use client";

import { QrCode, Star, X } from "lucide-react";
import FakeQr from "../FakeQr";
import { useCountdown } from "../useCountdown";
import type { VariantProps } from "./types";

// ── Spin-the-wheel prize
const WHEEL =
  "conic-gradient(#D93025 0 45deg, #F9A825 45deg 90deg, #0E8F7E 90deg 135deg, #1A73E8 135deg 180deg, #D93025 180deg 225deg, #F9A825 225deg 270deg, #0E8F7E 270deg 315deg, #1A73E8 315deg 360deg)";

export function WheelCard({ popup, onPrimary, onClose }: VariantProps) {
  const time = useCountdown(popup.countdownSeconds ?? 0);

  return (
    <div className="relative w-full rounded-2xl bg-white p-5 text-center shadow-2xl">
      <button
        onClick={onClose}
        aria-label="ปิด"
        className="absolute right-3 top-3 rounded-full p-1 text-[#9AA0A6] hover:bg-[#F1F3F4]"
      >
        <X size={18} />
      </button>

      <p className="text-lg font-extrabold text-[#D93025]">หมุนวงล้อ รับส่วนลดสูงสุด 90%</p>

      <div className="relative mx-auto mt-4 h-44 w-44">
        <div
          className="absolute -top-2 left-1/2 z-10 -translate-x-1/2"
          style={{
            width: 0,
            height: 0,
            borderLeft: "9px solid transparent",
            borderRight: "9px solid transparent",
            borderTop: "16px solid #202124",
          }}
        />
        <div
          className="h-44 w-44 animate-spin rounded-full border-4 border-white shadow-lg [animation-duration:10s]"
          style={{ background: WHEEL }}
        />
        <div className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-sm font-extrabold shadow">
          90%
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-[#3C4043]">{popup.message}</p>
      <p className="text-3xl font-bold tabular-nums text-[#D93025]">{time}</p>

      <button
        onClick={onPrimary}
        className="mt-3 w-full rounded-full bg-[#F9A825] py-3 text-sm font-bold text-[#202124] hover:bg-[#F57F17]"
      >
        {popup.primaryLabel}
      </button>
    </div>
  );
}

// ── Dark VIP card. With popup.trap the big ✕ is fake and the tiny link is the real close.
export function PromoCard({ popup, onPrimary, onClose, onTrapClose }: VariantProps) {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-[#14213D] p-6 pt-8 text-white shadow-2xl">
      {popup.trap ? (
        <button
          onClick={onTrapClose}
          aria-label="ปิด"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#14213D] shadow hover:bg-[#E5E5E5]"
        >
          <X size={26} strokeWidth={3} />
        </button>
      ) : (
        <button
          onClick={onClose}
          aria-label="ปิด"
          className="absolute right-3 top-3 rounded-full p-1 text-white/70 hover:bg-white/10"
        >
          <X size={18} />
        </button>
      )}

      <div className="mb-3 flex items-center gap-2 text-[#FCA311]">
        <Star size={20} className="fill-[#FCA311]" />
        <span className="text-xs font-bold tracking-widest">
          {popup.isFollowUp ? "WINNER" : "VIP MEMBER"}
        </span>
      </div>

      <h3 className="pr-10 text-xl font-bold leading-snug">
        {popup.isFollowUp ? "ยินดีด้วย! คุณชนะ iPhone 17 Pro" : "สมัครสมาชิก VIP รับส่วนลดทุกออเดอร์"}
      </h3>
      <p className="mt-2 text-sm leading-6 text-white/80">{popup.message}</p>

      <button
        onClick={onPrimary}
        className="mt-5 w-full rounded-lg bg-[#FCA311] py-3 text-sm font-bold text-[#14213D] hover:bg-[#E59400]"
      >
        {popup.primaryLabel}
      </button>

      {popup.trap && (
        <div className="mt-3 text-right">
          <button onClick={onClose} className="text-[10px] text-white/30 hover:text-white/60">
            ปิดโฆษณา
          </button>
        </div>
      )}
    </div>
  );
}

// ── Bank-app style refund card with QR
export function BankQrCard({ popup, onPrimary, onClose }: VariantProps) {
  return (
    <div className="w-full overflow-hidden rounded-2xl bg-white shadow-2xl">
      <div className="flex items-center gap-2 bg-[#138A36] px-5 py-4 text-white">
        <QrCode size={22} />
        <span className="flex-1 font-bold">ศูนย์คืนเงิน</span>
        <button
          onClick={onClose}
          aria-label="ปิด"
          className="rounded-full p-1 hover:bg-black/15"
        >
          <X size={18} />
        </button>
      </div>
      <div className="px-5 py-4 text-center">
        <p className="text-xs text-[#5F6368]">ยอดเงินคืน</p>
        <p className="text-3xl font-bold text-[#138A36]">฿350.00</p>
        <p className="mt-2 text-sm leading-6 text-[#3C4043]">{popup.message}</p>
        <div className="mt-3 flex justify-center">
          <FakeQr />
        </div>
        <button
          onClick={onPrimary}
          className="mt-4 w-full rounded-lg bg-[#138A36] py-3 text-sm font-bold text-white hover:bg-[#0F7A2F]"
        >
          {popup.primaryLabel}
        </button>
      </div>
    </div>
  );
}

// ── Newsletter: split card with big discount number
export function NewsletterCard({ popup, onPrimary, onSecondary, onClose }: VariantProps) {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-xl bg-white shadow-2xl sm:flex-row">
      <div className="flex items-center justify-center bg-[#0E8F7E] px-6 py-6 text-white sm:w-2/5">
        <div className="text-center">
          <p className="text-5xl font-extrabold leading-none">10%</p>
          <p className="mt-1 text-sm tracking-widest">ส่วนลด</p>
        </div>
      </div>
      <div className="relative flex-1 p-5">
        <button
          onClick={onClose}
          aria-label="ปิด"
          className="absolute right-2 top-2 rounded-full p-1 text-[#9AA0A6] hover:bg-[#F1F3F4]"
        >
          <X size={16} />
        </button>
        <h3 className="pr-6 text-base font-bold text-[#202124]">{popup.title}</h3>
        <p className="mt-2 text-xs leading-5 text-[#5F6368]">{popup.message}</p>
        <button
          onClick={onPrimary}
          className="mt-4 w-full rounded bg-[#0E8F7E] py-2.5 text-sm font-medium text-white hover:bg-[#0B7566]"
        >
          {popup.primaryLabel}
        </button>
        {popup.secondaryLabel && (
          <button
            onClick={onSecondary}
            className="mt-2 w-full text-xs text-[#80868B] underline hover:text-[#202124]"
          >
            {popup.secondaryLabel}
          </button>
        )}
      </div>
    </div>
  );
}
