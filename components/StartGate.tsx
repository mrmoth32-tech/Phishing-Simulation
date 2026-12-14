"use client";

import "@fontsource/prompt/600.css";
import "@fontsource/prompt/700.css";
import Image from "next/image";

const HEADING = { fontFamily: '"happy", var(--font-thai), sans-serif' };

const INTRO = {
  popup: "คุณกำลังเข้าเว็บไซต์ร้านค้าออนไลน์ ให้ใช้งานตามปกติ ระหว่างเลือกดูสินค้า อาจมีป๊อปอัปปรากฏขึ้น ให้ตัดสินใจเหมือนตอนที่เจอจริง คุณสามารถปิด ปล่อยผ่าน หรือรายงานได้จากเมนู ⋮ ของเบราว์เซอร์",
  sms: "คุณกำลังเปิดแอป SMS ให้อ่านและตัดสินใจเหมือนตอนที่เจอจริง คุณสามารถตอบกลับ ลบ หรือรายงานข้อความได้",
  email: "คุณกำลังเปิด Email ให้อ่านและตัดสินใจเหมือนตอนที่เจอจริง คุณสามารถลบหรือรายงานอีเมลได้",
};

const HINT = {
  popup: "คุณสามารถปิด ปล่อยผ่าน หรือรายงานได้จากเมนู ⋮ ของเบราว์เซอร์",
  sms: "ดูลิงก์จริงก่อนกด: มือถือให้กดค้างที่ลิงก์ คอมพิวเตอร์ให้ชี้เมาส์ที่ลิงก์",
  email: "ตรวจสอบลิงก์จริงก่อนกด: มือถือให้กดค้างที่ลิงก์ คอมพิวเตอร์ให้ชี้เมาส์ที่ลิงก์",
};

export default function StartGate({ onStart, type = "popup" }: {
  onStart: () => void;
  type?: keyof typeof INTRO;
}) {
  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-slate-950 text-white">
      <div className="relative z-10 flex min-h-[100dvh] items-center justify-center p-4">

        {/*main wrapper holds all three elements*/}
        <div
          style={{
            position: "relative", width: "100%", maxWidth: "420px",
          }}>

          {/*hook*/}
          <Image
            src="/images/hook.png"
            alt="Fishing hook"
            width={100}
            height={180}
            style={{
              position: "absolute", top: "-120px", left: "50%",
              transform: "translateX(-50%)", zIndex: 1, objectFit: "contain",
            }}
          />

          {/*  card */}
          <div className="relative w-full max-w-[420px] rounded-[28px] bg-slate-900 px-7 py-10 shadow-[0_30px_70px_rgba(28,43,74,0.15)] sm:px-10">
            {/* Name */}
            <div className="mt-5 happy-font text-center"
              style={HEADING}>
              <p className="text-[40px] font-normal leading-none">
                <span>ก่อนเริ่ม</span>
              </p>
            </div>

            <p className="mt-4 text-sm  leading-6">
              {INTRO[type]}
            </p>

            <p className="mt-4 rounded-xl bg-slate-800 p-3 text-sm leading-6">
              {HINT[type]}
            </p>

            <button
              onClick={onStart}
              className="mt-6 mx-auto flex h-12 w-40 items-center justify-center gap-2 
              rounded-full bg-[#1F2A6B] text-base 
              font-semibold text-white transition-colors 
             hover:bg-[#18225A]">

              เริ่มใช้งาน
            </button>
          </div>

          {/* cover */}
          <div className="bg-slate-900"
            style={{
              position: "absolute", top: "0px", left: "45%",
              transform: "translateX(-50%)", width: "55px", height: "40px",


              zIndex: 2,
            }} />
        </div>
      </div>
    </main>
  );
}