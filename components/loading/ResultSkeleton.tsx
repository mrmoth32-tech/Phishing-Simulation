import { Skeleton } from "@/components/loading/Skeleton";

export function ResultSkeleton() {
    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
            }}
        >
            <div
                style={{
                    background: "#1C1C1E",
                    borderRadius: 20,
                    padding: 32,
                    maxWidth: 420,
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 16,
                }}
            >
                <Skeleton width={64} height={64} rounded={99} />
                <Skeleton width={200} height={24} />
                <Skeleton width={110} height={64} />
                <Skeleton width={110} height={30} rounded={20} />

                {/* Feedback boxes */}
                <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
                    <Skeleton width={120} height={12} />
                    <Skeleton height={36} rounded={10} />
                    <Skeleton height={36} rounded={10} />
                </div>

                {/* Buttons */}
                <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                    <Skeleton height={48} rounded={12} />
                    <Skeleton height={48} rounded={12} />
                </div>
            </div>
        </div>
    );
}