"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { AdminUserDetailSkeleton } from "@/components/loading/AdminUserDetailSkeleton";
import { ChevronDown, ChevronLeft } from "lucide-react";

type Detail = {
  user: { id: string; name: string; email: string; role: string; createdAt: string };
  overallScore: number | null;
  overallRisk: string | null;
  completedCount: number;
  typeAverages: { SMS: number | null; EMAIL: number | null; POPUP: number | null };
  history: {
    id: string;
    simulationTitle: string;
    simulationType: string;
    score: number;
    riskLevel: string;
    completedAt: string;
    decisionTime: number | null;
    completionTime: number | null;
    reportTime: number | null;
    actions: string[];
  }[];
};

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

function riskBadge(risk: string | null) {
  if (risk === "LOW") return "bg-green-500/10 border-green-500/30 text-green-400";
  if (risk === "MEDIUM") return "bg-yellow-500/10 border-yellow-500/30 text-yellow-400";
  if (risk === "HIGH") return "bg-red-500/10 border-red-500/30 text-red-400";
  return "bg-slate-700/30 border-slate-600/40 text-slate-400";
}

function riskLabel(risk: string | null) {
  if (risk === "LOW") return "ต่ำ";
  if (risk === "MEDIUM") return "ปานกลาง";
  if (risk === "HIGH") return "สูง";
  return "ยังไม่ได้ทดสอบ";
}

function scoreBar(score: number) {
  const color = score >= 80 ? "bg-green-500" : score >= 50 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div className="w-full bg-slate-700 rounded-full h-2">
      <div className={`${color} h-2 rounded-full`} style={{ width: `${score}%` }} />
    </div>
  );
}

function fmtTime(s: number | null) {
  if (s === null) return "—";
  if (s < 60) return `${s}s`;
  return `${Math.floor(s / 60)}m ${s % 60}s`;
}

export default function AdminUserDetailPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const [data, setData] = useState<Detail | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const isAdmin = (session?.user as any)?.role === "ADMIN";

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated" && !isAdmin) router.push("/dashboard");
  }, [status, isAdmin, router]);

  useEffect(() => {
    if (status !== "authenticated" || !isAdmin) return;
    fetch(`/api/admin/users/${params.id}`)
      .then(async (r) => {
        if (!r.ok) {
          setNotFound(true);
          return;
        }
        setData(await r.json());
      })
      .finally(() => setLoading(false));
  }, [status, isAdmin, params.id]);

  if (status === "loading" || loading) {
    return <AdminUserDetailSkeleton />;
  }

  if (notFound || !data) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-4">
        <p className="text-slate-400">ไม่พบข้อมูล</p>
        <Link href="/admin" className="text-blue-400 hover:underline text-sm">
          กลับหน้าแอดมิน
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        <Link
          href="/admin"
          className="inline-flex items-center text-slate-400 hover:text-yellow-400 transition-colors text-sm"
        >
          <ChevronLeft /> กลับ
        </Link>

        {/* User info */}
        <div>
          <h1 className="text-2xl font-bold">{data.user.name}</h1>
          <p className="text-slate-400 mt-1">{data.user.email}</p>
          <p className="text-slate-500 text-xs mt-1">
            Joined {new Date(data.user.createdAt).toLocaleDateString()}
          </p>
        </div>

        {/* Score cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900  rounded-xl p-6">
            <p className="text-slate-400 text-sm mb-2">คะแนนโดยรวม</p>
            {data.overallScore !== null ? (
              <>
                <p className="text-4xl font-bold mb-3">{data.overallScore}</p>
                {scoreBar(data.overallScore)}
              </>
            ) : (
              <p className="text-4xl font-bold text-slate-500">—</p>
            )}
          </div>
          <div className="bg-slate-900  rounded-xl p-6">
            <p className="text-slate-400 text-sm mb-2">ระดับความเสี่ยง</p>
            <span
              className={`inline-block text-lg font-bold border px-3 py-1 rounded ${riskBadge(data.overallRisk)}`}
            >
              {riskLabel(data.overallRisk)}

            </span>
          </div>
          <div className="bg-slate-900  rounded-xl p-6">
            <p className="text-slate-400 text-sm mb-2">การทดสอบที่สำเร็จ</p>
            <p className="text-4xl font-bold">{data.completedCount}</p>
          </div>
        </div>

        {/* SMS vs Email vs Popup */}
        <div className="bg-slate-900  rounded-xl p-6">
          <h2 className="font-semibold mb-4">SMS vs Email vs Popup</h2>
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

        {/* History */}
        <div className="rounded-xl p-6">
          <h2 className="font-semibold mb-4">ประวัติการทดสอบ</h2>
          {data.history.length === 0 ? (
            <p className="text-slate-500 text-sm py-6 text-center">ยังไม่มีการทดสอบ</p>
          ) : (
            <div className="space-y-3">
              {data.history.map((h) => (
                <div key={h.id} className="bg-slate-900 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-medium text-sm">{h.simulationTitle}</p>
                      <p className="text-slate-500 text-xs mt-0.5">
                        {h.simulationType} • {new Date(h.completedAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{h.score}</p>
                      <span
                        className={`text-xs border px-2 py-0.5 rounded ${riskBadge(h.riskLevel)}`}
                      >
                        {riskLabel(h.riskLevel)}
                      </span>
                    </div>
                  </div>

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
                    <div className="text-center">
                      <p className="text-slate-500 text-xs mb-1">ใช้เวลาไปทั้งหมด</p>
                      <p className="test-sm font-medium">
                        {h.reportTime !== null ? `${h.reportTime} วินาที` : "—"}</p>
                    </div>
                  </div>

                  {h.actions.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {Object.entries(
                        h.actions.reduce((acc: Record<string, number>, a) => {
                          acc[a] = (acc[a] ?? 0) + 1;
                          return acc;
                        }, {})
                      ).map(([action, count]) => (
                        <span
                          key={action}
                          className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded"
                        >
                          {ACTION_LABELS[action] ?? action}
                          {count > 0 && ` ${count} ครั้ง`}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
