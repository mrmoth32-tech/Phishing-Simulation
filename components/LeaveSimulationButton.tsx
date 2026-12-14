"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DoorOpen } from "lucide-react";

type Props = {
    attemptId: string | null;
    firstActionDone: boolean;
    resultPath: string;
};

export default function LeaveSimulationButton({ attemptId, firstActionDone, resultPath }: Props) {
    const router = useRouter();
    const [isHover, setIsHover] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleBack() {
        if (loading) return;

        // FIX: previously required BOTH attemptId AND firstActionDone, so
        // leaving after only auto-dismissed popups (which record no action
        // on purpose) skipped /api/attempts/complete entirely — attempt
        // stayed isComplete:false forever and no score/history row was ever
        // created. An attempt existing at all is reason enough to finalize
        // it; firstActionDone is no longer part of this check.
        if (!attemptId) {
            router.push("/simulation");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/attempts/complete", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ attemptId }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Could not complete simulation");
            router.push(`${resultPath}?score=${data.score}&risk=${data.riskLevel}&attemptId=${attemptId}`);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    }

    return (
        <button
            onClick={handleBack}
            disabled={loading}
            aria-label="Back to Simulations"
            onMouseEnter={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
            className="fixed bottom-5 left-3  z-[1000]"
            style={{
                width: isHover ? 60 : 56,
                height: isHover ? 60 : 56,
                borderRadius: 30,
                background: isHover ? "#b91c1c" : "#dc2626",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.35)",
                cursor: loading ? "wait" : "pointer",
                transition: "background 0.2s ease, width 0.2s ease, height 0.2s ease", color: "#FFFFFF",
                fontSize: 17,
                fontWeight: "700",
            }}
        >
            <DoorOpen size={22} color="#FFFFFF" strokeWidth={2.5} />
        </button>
    );
}