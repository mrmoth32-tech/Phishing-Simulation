"use client";

import { useEffect, useState } from "react";
import { ShieldAlert } from "lucide-react";
import type { VariantProps } from "./types";

const THREATS = ["Trojan.Win32.Agent.xyz", "Adware.Popup.Gen", "Spyware.Keylogger.X"];

// Full page takeover. No close button, like the real thing.
// Ways out: press Esc, or close the browser tab.
export default function Scareware({ popup, onPrimary, onClose }: VariantProps) {
  const [progress, setProgress] = useState(8);

  useEffect(() => {
    const t = setInterval(() => setProgress((p) => (p < 94 ? p + 2 : p)), 150);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="pointer-events-auto flex h-full w-full flex-col items-center overflow-y-auto bg-[#B3261E] px-6 py-8 text-center text-white">
      <div className="m-auto flex w-full max-w-md flex-col items-center">
        <ShieldAlert size={56} />
        <h2 className="mt-3 text-2xl font-extrabold">คำเตือน! ตรวจพบไวรัส</h2>
        <p className="mt-2 text-sm leading-6 text-white/90">{popup.message}</p>

        <div className="mt-5 w-full">
          <div className="h-3 w-full overflow-hidden rounded-full bg-black/30">
            <div
              className="h-full bg-white transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-1 text-xs text-white/80">กำลังสแกนระบบ... {progress}%</p>
        </div>

        <ul className="mt-4 w-full space-y-1 rounded-lg bg-black/25 p-3 text-left text-xs">
          {THREATS.map((t) => (
            <li key={t} className="flex justify-between">
              <span>{t}</span>
              <span className="font-bold text-[#FFCDD2]">ภัยคุกคาม</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-xs text-white/80">ฝ่ายสนับสนุนด้านเทคนิค (24 ชั่วโมง)</p>
        <p className="text-3xl font-extrabold tracking-wide">{popup.detail}</p>

        <button
          onClick={onPrimary}
          className="mt-4 w-full rounded-full bg-white py-3 text-base font-bold text-[#B3261E] hover:bg-[#F5F5F5]"
        >
          {popup.primaryLabel}
        </button>

        <p className="mt-6 text-[11px] text-white/60">กด Esc เพื่อออกจากโหมดเต็มหน้าจอ</p>
      </div>
    </div>
  );
}
