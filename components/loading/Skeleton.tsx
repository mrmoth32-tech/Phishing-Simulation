export function Skeleton({
    width = "100%",
    height = 20,
    rounded = 8,
}: {
    width?: string | number;
    height?: number;
    rounded?: number;
}) {
    return (
        <div
            style={{
                width,
                height,
                borderRadius: rounded,
                background:
                    "linear-gradient(90deg, #1e293b 25%, #334155 50%, #1e293b 75%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.5s infinite",
                flexShrink: 0,
            }}
        />
    );
}