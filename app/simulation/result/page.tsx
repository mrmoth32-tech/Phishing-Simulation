"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ResultSkeleton } from "@/components/loading/ResultSkeleton";
import { buildFeedback } from "@/lib/feedback";


const SIM_PATHS: Record<string, string> = {
    SMS: "/simulation/sms",
    EMAIL: "/simulation/email",
    POPUP: "/simulation/popup",
};

function ResultContent() {
    const params = useSearchParams();
    const router = useRouter();
    const score = params.get("score") ?? "0";
    const risk = params.get("risk") ?? "HIGH";
    const attemptId = params.get("attemptId");

    const [actions, setActions] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [simType, setSimType] = useState<string | null>(null);

    useEffect(() => {
        if (!attemptId) {
            setLoading(false);
            return;
        }
        fetch(`/api/attempts/${attemptId}/actions`)
            .then(r => r.json())
            .then(d => {
                setSimType(d.simulationType ?? null);
                setActions(d.actions ?? []);
                setLoading(false);
            });
    }, [attemptId]);

    if (loading) return <ResultSkeleton />;

    const feedback = buildFeedback(actions);
    const isGood = Number(score) >= 80;

    return (
        <div className="bg-slate-950 min-h-screen text-white flex items-center justify-center"
            style={{
                fontFamily: "var(--font-thai), -apple-system, BlinkMacSystemFont, sans-serif",
            }}>
            <div className="bg-slate-900"
                style={{
                    borderRadius: 20, padding: 32,
                    maxWidth: 420, width: "100%", textAlign: "center",
                }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>
                    {isGood ? "🛡️" : "⚠️"}
                </div>
                <h2 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 8px" }}>
                    จบการจำลอง
                </h2>

                <div style={{ fontSize: 72, fontWeight: 700, margin: "0 0 8px" }}>
                    {score}
                </div>

                <div style={{
                    display: "inline-block",
                    padding: "6px 16px", borderRadius: 20, marginBottom: 24,
                    background: risk === "LOW" ? "#1A3A1A" : risk === "MEDIUM" ? "#3A2E1A" : "#3A1A1A",
                    color: risk === "LOW" ? "#34C759" : risk === "MEDIUM" ? "#FF9500" : "#FF3B30",
                    fontWeight: 600, fontSize: 15,
                }}>
                    {risk === "LOW" ? "ความเสี่ยงต่ำ" : risk === "MEDIUM" ? "ความเสี่ยงปานกลาง" : "ความเสี่ยงสูง"}
                </div>

                {/* What you did well */}
                {feedback.good.length > 0 && (
                    <div style={{ textAlign: "left", marginBottom: 16 }}>
                        <p style={{ fontSize: 13, color: "#8E8E93", marginBottom: 8, fontWeight: 600 }}>สิ่งที่คุณทำได้ดี</p>
                        {feedback.good.map((g, i) => (
                            <div key={i} style={{ background: "#1A3A1A", borderRadius: 10, padding: "8px 12px", marginBottom: 6, fontSize: 13, color: "#B4E6B4" }}>
                                <div style={{ display: "flex", gap: 8 }}>
                                    <g.icon size={16} style={{ flexShrink: 0 }} />
                                    <span>{g.text}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* What went wrong */}
                {feedback.bad.length > 0 && (
                    <div style={{ textAlign: "left", marginBottom: 16 }}>
                        <p style={{ fontSize: 13, color: "#8E8E93", marginBottom: 8, fontWeight: 600 }}>สิ่งที่ผิดพลาด</p>
                        {feedback.bad.map((b, i) => (
                            <div key={i} style={{ background: "#3A1A1A", borderRadius: 10, padding: "8px 12px", marginBottom: 6, fontSize: 13, color: "#FFB4B4" }}>
                                <div style={{ display: "flex", gap: 8 }}>
                                    <b.icon size={16} style={{ flexShrink: 0 }} />
                                    <span>{b.text}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Tips */}
                {feedback.tips.length > 0 && (
                    <div style={{ textAlign: "left", marginBottom: 24 }}>
                        <p style={{ fontSize: 13, color: "#8E8E93", marginBottom: 8, fontWeight: 600 }}>เคล็ดลับ</p>
                        {feedback.tips.map((t, i) => (
                            <div key={i} style={{ borderTop: "1px solid #3A3A3A", width: "100%", display: "flex", alignItems: "flex-start", gap: 8, padding: "8px 12px", marginBottom: 6, fontSize: 13, color: "#E5E5EA" }}>
                                <t.icon size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                                <span>{t.text}</span>
                            </div>
                        ))}
                    </div>
                )}

                {simType && SIM_PATHS[simType] && (
                    <button
                        onClick={() => router.push(SIM_PATHS[simType])}
                        style={{
                            width: "60%", padding: 14, background: "transparent",
                            border: "1px solid #fadb00ff", borderRadius: 100, color: "#FADB00",
                            fontSize: 16, fontWeight: 600, cursor: "pointer", marginTop: 10,
                        }}
                    >
                        ลองอีกครั้ง
                    </button>
                )}

                <button
                    onClick={() => router.push("/dashboard")}
                    style={{
                        width: "60%", padding: 14, background: "#007AFF",
                        border: "none", borderRadius: 100, color: "white",
                        fontSize: 16, fontWeight: 600, cursor: "pointer", marginTop: 10,
                    }}
                >
                    แดชบอร์ด
                </button>

                <button
                    className="bg-slate-700"
                    onClick={() => router.push("/simulation")}
                    style={{
                        width: "60%", padding: 14,
                        border: "none", borderRadius: 100, color: "#ffffffff",
                        fontSize: 16, cursor: "pointer", marginTop: 10,
                    }}
                >
                    การจำลองอื่น
                </button>
            </div>
        </div >
    );
}

export default function ResultPage() {
    return (
        <Suspense>
            <ResultContent />
        </Suspense>
    );
}