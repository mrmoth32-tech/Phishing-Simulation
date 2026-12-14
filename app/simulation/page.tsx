"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { SimulationListSkeleton } from "@/components/loading/SimulationListSkeleton";
import { ChevronRight, ChevronLeft } from "lucide-react";
const simulations = [
  {
    id: "sim-sms-1",
    type: "SMS",
    title: "SMS",
    description: "คุณสามารถแยกแยะข้อความ SMS ปลอมที่แอบอ้างเป็นธนาคารได้หรือไม่?",
    icon: "/icons/sms_icon.jpg",
    href: "/simulation/sms",
  },
  {
    id: "sim-email-1",
    type: "EMAIL",
    title: "Email",
    description: "อีเมลจากฝ่ายสนับสนุน IT ฉบับนี้เป็นของจริงหรือฟิชชิง?",
    icon: "/icons/email_icon.jpg",
    href: "/simulation/email",
  },
  {
    id: "sim-popup-1",
    type: "POPUP",
    title: "Pop-up",
    description: "เมื่อมีป๊อปอัปแจ้งเตือนที่น่าตกใจเด้งขึ้นมา คุณจะรับมืออย่างไร?",
    icon: "/icons/popup_icon.jpg",
    href: "/simulation/popup",
  },
];

export default function SimulationPage() {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  if (status === "loading") return <SimulationListSkeleton />;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">

        <Link
          href="/dashboard"
          className="inline-flex items-center text-slate-400 hover:text-yellow-400 transition-colors text-sm"
        >
          <ChevronLeft />กลับหน้าแดชบอร์ด
        </Link>
      </nav>

      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12">        <h1 className="text-2xl font-bold mb-2">เลือกการจำลองที่ต้องการ</h1>
        <p className="text-slate-400 mb-8">
          แบบจำลองแต่ละชุด จะทดสอบความสามารถในการสังเกตกลลวงฟิชชิงในรูปแบบที่แตกต่างกัน
        </p>

        <div className="grid gap-4 ">
          {simulations.map((sim) => (
            <Link
              key={sim.id}
              href={sim.href}
              className="bg-slate-900 rounded-xl p-4 sm:p-6 flex items-center gap-3 sm:gap-5 transition-all group"            >
              <img src={sim.icon} alt={sim.title} className="w-12 h-12 object-contain" />
              <div className=" flex-1">
                <h2 className="font-semibold group-hover:text-yellow-600 transition-colors">
                  {sim.title}
                </h2>
                <p className="text-slate-400 group-hover:text-yellow-400 transition-colors text-sm mt-1">{sim.description}</p>
              </div>
              <div className="text-slate-600 group-hover:text-yellow-400 transition-colors">
                <ChevronRight />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
