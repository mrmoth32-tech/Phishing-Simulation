"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ProfileDropdown from "@/components/ProfileDropdown";
import { AdminSkeleton } from "@/components/loading/AdminSkeleton";


type UserRow = {
  id: string;
  name: string;
  email: string;
  role: string;
  overallScore: number | null;
  overallRisk: string | null;
  completedCount: number;
  typeAverages: {
    SMS: number | null;
    EMAIL: number | null;
    POPUP: number | null;
  };
};

function riskBadge(risk: string | null) {
  if (risk === "LOW")
    return "bg-green-500/10 border-green-500/30 text-green-400";
  if (risk === "MEDIUM")
    return "bg-yellow-500/10 border-yellow-500/30 text-yellow-400";
  if (risk === "HIGH")
    return "bg-red-500/10 border-red-500/30 text-red-400";
  return "bg-slate-700/30 border-slate-600/40 text-slate-400";
}

function riskLabel(risk: string | null) {
  if (risk === "LOW") return "ต่ำ";
  if (risk === "MEDIUM") return "ปานกลาง";
  if (risk === "HIGH") return "สูง";
  return "ยังไม่ได้ทดสอบ";
}



export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [sort, setSort] = useState("score-asc");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated" && (session?.user as any)?.role !== "ADMIN") {
      router.push("/dashboard");
    }
  }, [status, session, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/admin/users")
        .then((r) => r.json())
        .then((d) => {
          setUsers(d.users ?? []);
          setLoading(false);
        });
    }
  }, [status]);

  const filtered = users
    .filter((u) => {
      if (filter === "ALL") return true;
      if (filter === "NONE") return u.overallRisk === null;
      return u.overallRisk === filter;
    })



    .sort((a, b) => {
      if (sort === "nameA") return a.name.localeCompare(b.name);
      if (sort === "nameZ") return b.name.localeCompare(a.name);

      const aScore = a.overallScore;
      const bScore = b.overallScore;

      // Always put NONE at the bottom
      if (aScore == null) return 1;
      if (bScore == null) return -1;

      if (sort === "score-asc") return aScore - bScore;
      return bScore - aScore;
    });



  if (status === "loading" || loading) return <AdminSkeleton />;

  const HEADING = { fontFamily: '"happy", var(--font-thai), sans-serif' };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div
          style={HEADING}
          className="flex items-center text-[clamp(1.75rem,4.5vw,3.9rem)]">
          <span className="text-[#FADB00]">Admin</span>
          <span >Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="rounded-full bg-slate-700 px-4 py-2 text-white hover:bg-slate-600"
          >
            แดชบอร์ด
          </Link>

          <ProfileDropdown name={session?.user?.name} email={session?.user?.email} />

        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div>
          <h2 className="text-2xl font-bold">จำนวนผู้ใช้งานระบบ</h2>
          <p className="text-slate-400 mt-1">{users.length} บัญชี</p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "ต่ำ", match: (u: UserRow) => u.overallRisk === "LOW" },
            { label: "ปานกลาง", match: (u: UserRow) => u.overallRisk === "MEDIUM" },
            { label: "สูง", match: (u: UserRow) => u.overallRisk === "HIGH" },
            { label: "ยังไม่ได้ทดสอบ", match: (u: UserRow) => u.overallRisk === null },
          ].map((card) => (
            <div
              key={card.label}
              className="bg-slate-900 rounded-xl p-5"
            >
              <p className="text-slate-400 text-sm">{card.label}</p>
              <p className="text-3xl font-bold mt-1">
                {users.filter(card.match).length}
              </p>
              <p className="text-slate-500 text-xs mt-1">ผู้ใช้</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap">
          <div className="flex gap-2 flex-wrap">
            {["ALL", "LOW", "MEDIUM", "HIGH", "NONE"].map((f) => {
              const labels: Record<string, string> = {
                ALL: "ทั้งหมด",
                LOW: "ต่ำ",
                MEDIUM: "ปานกลาง",
                HIGH: "สูง",
                NONE: "ยังไม่ได้ทดสอบ",
              };

              const colors: Record<string, string> = {
                ALL: "bg-blue-600 text-white hover:bg-blue-700",
                LOW: "bg-green-600 text-white hover:bg-green-700",
                MEDIUM: "bg-yellow-500 text-black hover:bg-yellow-600",
                HIGH: "bg-red-600 text-white hover:bg-red-700",
                NONE: "bg-gray-600 text-white hover:bg-gray-700",
              };

              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${filter === f
                    ? colors[f]
                    : "bg-slate-800 text-slate-400 hover:text-white"
                    }`}
                >
                  {labels[f]}
                </button>
              );
            })}
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-slate-800 text-slate-300 text-sm px-3 py-1.5 rounded-lg "
          >
            <option value="score-desc">ต่ำ → สูง</option>
            <option value="score-asc">สูง → ต่ำ</option>
            <option value="nameA">ตามอักษร A–Z</option>
            <option value="nameZ">ตามอักษร Z–A</option>
          </select>
        </div>

        {/* Table */}
        <div className="bg-slate-900 rounded-xl overflow-x-auto">
          <table className="w-full text-sm min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-left">
                <th className="px-4 py-3 font-medium">ผู้ใช้</th>
                <th className="px-4 py-3 font-medium">คะแนนรวม</th>
                <th className="px-4 py-3 font-medium">ความเสี่ยง</th>
                <th className="px-4 py-3 font-medium">เสร็จสิ้น</th>
                <th className="px-4 py-3 font-medium">SMS</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Popup</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-8 text-center align-middle text-slate-500 w-full"
                  >
                    ไม่มีข้อมูล
                  </td>
                </tr>
              ) : (
                filtered.map((u) => (
                  <tr
                    key={u.id}
                    onClick={() => router.push(`/admin/users/${u.id}`)}
                    className="border-b border-slate-800 last:border-0 hover:bg-slate-800/50 cursor-pointer"
                  >
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="font-medium text-white">{u.name}</p>
                      <p className="text-slate-500 text-xs">{u.email}</p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="font-bold text-white">
                        {u.overallScore ?? "—"}
                      </span>
                      {u.overallScore !== null && (
                        <span className="text-slate-500">/100</span>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${riskBadge(u.overallRisk)}`}
                      >
                        {riskLabel(u.overallRisk)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300 whitespace-nowrap">
                      {u.completedCount}
                    </td>
                    <td className="px-4 py-3 text-slate-300 whitespace-nowrap">
                      {u.typeAverages.SMS ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-300 whitespace-nowrap">
                      {u.typeAverages.EMAIL ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-300 whitespace-nowrap">
                      {u.typeAverages.POPUP ?? "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}