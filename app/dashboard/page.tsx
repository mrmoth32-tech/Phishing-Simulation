"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { getTips } from "@/lib/tips";
import Link from "next/link";
import ProfileDropdown from "@/components/ProfileDropdown";
import { DashboardSkeleton } from "@/components/loading/DashboardSkeleton";
import StartButton from "@/components/StartButton";


type DashboardData = {
  overallScore: number | null;
  overallRisk: string | null;
  completedCount: number;
  typeAverages: { SMS: number | null; EMAIL: number | null; POPUP: number | null };
  actionStats: {
    totalReported: number;
    totalDeleted: number;
    correctReports: number;
    correctDeletes: number;
    wrongReports: number;
  };
  history: {
    id: string;
    simulationTitle: string;
    simulationType: string;
    score: number;
    riskLevel: string;
    completedAt: string;
    actions: string[];
    decisionTime: number | null;
    completionTime: number | null;

  }[];
};

function riskColor(risk: string) {
  if (risk === "LOW") return "text-green-400";
  if (risk === "MEDIUM") return "text-yellow-400";
  return "text-red-400";
}

function riskBg(risk: string) {
  if (risk === "LOW") return "bg-green-500/10 border-green-500/30 text-green-400";
  if (risk === "MEDIUM") return "bg-yellow-500/10 border-yellow-500/30 text-yellow-400";
  return "bg-red-500/10 border-red-500/30 text-red-400";
}

function riskLabel(risk: string | null) {
  if (risk === "LOW") return "ความเสี่ยงต่ำ";
  if (risk === "MEDIUM") return "ความเสี่ยงปานกลาง";
  if (risk === "HIGH") return "ความเสี่ยงสูง";
  return "ยังไม่ได้ทดสอบ";
}

function scoreBar(score: number) {
  const color =
    score >= 80 ? "bg-green-500" : score >= 50 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div className="w-full bg-slate-700 rounded-full h-2">
      <div
        className={`${color} h-2 rounded-full transition-all`}
        style={{ width: `${score}%` }}
      />
    </div>
  );
}

const ACTION_LABELS: Record<string, string> = {
  CLICKED_LINK: "คลิกลิงก์ที่ปลอดภัย",
  CLICKED_PHISHING_LINK: "คลิกลิงก์ฟิชชิง",
  OPENED_ATTACHMENT: "เปิดไฟล์แนบ",
  SUBMITTED_FORM: "กรอกและส่งข้อมูลในฟอร์ม",
  INTERACTED_POPUP: "กดโต้ตอบกับป๊อปอัป",
  FALSE_REPORT: "รายงานผิดพลาด",
  REPORTED_PHISHING: "รายงานฟิชชิง",
  REPORTED_NORMAL_AS_SPAM: "รายงานข้อความปกติเป็นสแปม",
  IGNORED: "เพิกเฉยต่อข้อความ",
  OPENED_NORMAL_MESSAGE: "เปิดอ่านข้อความปกติ",
  OPENED_PHISHING_MESSAGE: "เปิดอ่านข้อความฟิชชิง",
  DELETED_NORMAL: "ลบข้อความปกติ",
  DELETED_PHISHING: "ลบข้อความฟิชชิง",
};

const HEADING = { fontFamily: '"happy", var(--font-thai), sans-serif' };


export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/dashboard")
        .then((r) => r.json())
        .then((d) => {
          setData(d);
          setLoading(false);
        });
    }
  }, [status]);


  //loading
  if (status === "loading" || loading) return <DashboardSkeleton />;

  if (!data) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Nav */}
      <nav className="flex items-center justify-between gap-2 border-b border-slate-900 px-4 py-3 sm:px-6 sm:py-4">
        <div
          style={HEADING}
          className="flex items-center text-[clamp(1.15rem,4.5vw,3.9rem)]"
        >
          <span>Phishing</span>
          <span className="text-[#FADB00]">Simulation</span>
        </div>

        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs sm:gap-4 sm:text-base">
          <StartButton />

          {(session?.user as any)?.role === "ADMIN" && (
            <Link
              href="/admin"
              className="rounded-full px-3 py-2 text-[#fadb00ff] sm:px-4 border border-[#fadb00ff]"

            >
              แอดมิน
            </Link>
          )}

          <ProfileDropdown name={session?.user?.name} email={session?.user?.email} />
        </div>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">แดชบอร์ดของคุณ</h1>
          <p className="text-slate-400 mt-1">
            ดูผลสรุปคะแนนของคุณได้ที่นี่
          </p>
        </div>

        {/* Score cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900 rounded-xl p-6">
            <p className="text-slate-400 text-sm mb-2">คะแนนรวม</p>
            {data.overallScore !== null ? (
              <>
                <p className="text-4xl font-bold mb-3">{data.overallScore}</p>
                {scoreBar(data.overallScore)}
              </>
            ) : (
              <>
                <p className="text-4xl font-bold mb-3 text-slate-500">-</p>
                <p className="text-slate-600 text-xs">ยังไม่ได้เข้าทำการทดสอบ</p>
              </>
            )}
          </div>

          <div className="bg-slate-900  rounded-xl p-6">
            <p className="text-slate-400 text-sm mb-2">ระดับความเสี่ยง</p>
            {data.overallRisk !== null ? (
              <>
                <p className={`text-3xl font-bold ${riskColor(data.overallRisk)}`}>
                  {riskLabel(data.overallRisk)}
                </p>
                <p className="text-slate-500 text-sm mt-2">
                  {data.overallRisk === "LOW" && "ความตระหนักรู้ด้านฟิชชิงดี"}
                  {data.overallRisk === "MEDIUM" && "ต้องปรับปรุง"}
                  {data.overallRisk === "HIGH" && "ต้องการการฝึกฝนและอบรม"}
                </p>
              </>
            ) : (
              <>
                <p className="text-3xl font-bold text-slate-500">NONE</p>
                <p className="text-slate-600 text-xs">กรุณาเข้าทำการทดสอบก่อน</p>
              </>
            )}
          </div>

          <div className="bg-slate-900  rounded-xl p-6">
            <p className="text-slate-400 text-sm mb-2">การทดสอบที่สำเร็จ</p>
            <p className="text-4xl font-bold">{data.completedCount}</p>
            <p className="text-slate-500 text-sm mt-2">ครั้ง</p>
          </div>
        </div>

        {/* Report/Delete Stats */}
        {data.completedCount > 0 && (
          <div className="rounded-xl p-6">
            <h2 className="font-semibold mb-4">การกระทำของคุณ</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-green-400">{data.actionStats.correctReports}</p>
                <p className="text-slate-400 text-xs mt-1">รายงานถูกต้อง</p>
              </div>
              <div className="bg-slate-900 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-red-400">{data.actionStats.wrongReports}</p>
                <p className="text-slate-400 text-xs mt-1">รายงานผิดพลาด</p>
              </div>
              <div className="bg-slate-900 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-blue-400">{data.actionStats.correctDeletes}</p>
                <p className="text-slate-400 text-xs mt-1">ลบถูกต้อง</p>
              </div>
              <div className="bg-slate-900 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-white">
                  {data.actionStats.totalReported + data.actionStats.totalDeleted}
                </p>
                <p className="text-slate-400 text-xs mt-1">การกระทำทั้งหมด</p>
              </div>
            </div>
          </div>
        )}



        {/* Tips box */}
        <div className="bg-slate-900 rounded-xl p-6">
          <h2 className="font-semibold mb-4">💡 เคล็ดลับ & คำแนะนำ</h2>
          <div className="space-y-3">
            {getTips(data.history).map((tip, i) => (
              <div
                key={i}
                className="bg-slate-900  rounded-lg px-4 py-3 text-sm text-slate-300 leading-relaxed"
              >
                <div className="flex items-start gap-2">
                  <tip.icon className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{tip.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/*Score By type */}
        <div className="bg-slate-900 rounded-xl p-6">
          <h2 className="font-semibold mb-4">ผลคะแนนแต่ละประเภท</h2>
          <div className="space-y-4">
            {(["SMS", "EMAIL", "POPUP"] as const).map((type) => {
              const v = data.typeAverages[type];
              return (
                <div key={type}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">{type}</span>
                    <span className="font-medium">{v !== null ? `${v}/100` : "—"}</span>
                  </div>
                  {v !== null ? (
                    scoreBar(v)
                  ) : (
                    <div className="w-full bg-slate-700 rounded-full h-2" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Simulation history */}
        <div className="rounded-xl p-6">
          <h2 className="font-semibold mb-4">ประวัติการทดสอบ</h2>
          {data.history.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <p className="text-slate-500">ยังไม่มีการทดสอบ</p>
              <StartButton />
            </div>
          ) : (
            <div className="space-y-3">
              {data.history.map((h) => (
                <div
                  key={h.id}
                  className="bg-slate-900  rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-medium text-sm">{h.simulationTitle}</p>
                      <p className="text-slate-500 text-xs mt-1">
                        {h.simulationType} •{" "}
                        {new Date(h.completedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold">{h.score}</p>
                      <span
                        className={`text-xs border px-2 py-0.5 rounded ${riskBg(h.riskLevel)}`}>
                        {riskLabel(h.riskLevel)}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  {h.actions.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-3 border-t border-slate-700">
                      {Object.entries(
                        h.actions.reduce((acc: Record<string, number>, a) => {
                          acc[a] = (acc[a] ?? 0) + 1;
                          return acc;
                        }, {})
                      ).map(([action, count]) => (
                        <span
                          key={action}
                          className="text-xs bg-slate-900 text-slate-400 px-2 py-0.5 rounded"
                        >
                          {ACTION_LABELS[action] ?? action}
                          {count > 0 && ` ${count} ครั้ง`}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Time info */}
                  <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-700">
                    <div className="text-center">
                      <p className="text-slate-500 text-xs mb-1">เวลาที่ใช้ตัดสินใจ</p>
                      <p className="test-sm font-medium">
                        {h.decisionTime !== null ? `${h.decisionTime} วินาที` : "—"}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-slate-500 text-xs mb-1">ใช้เวลาไปทั้งหมด</p>
                      <p className="test-sm font-medium">
                        {h.completionTime !== null ? `${h.completionTime} วินาที` : "—"}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
