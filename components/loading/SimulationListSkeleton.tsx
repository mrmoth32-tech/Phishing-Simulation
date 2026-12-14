import { Skeleton } from "@/components/loading/Skeleton";

export function SimulationListSkeleton() {
    return (
        <div className="min-h-screen bg-slate-950 text-white">
            {/* Nav */}
            <nav className="border-b border-slate-800 px-6 py-4">
                <div className="flex justify-end">
                    <Skeleton width={115} height={18} />
                </div>
            </nav>

            <div className="max-w-3xl mx-auto px-20 py-12">
                {/* Title */}
                <div className="space-y-2 mb-8">
                    <Skeleton width={220} height={28} />
                    <Skeleton width={320} height={16} />
                    <Skeleton width={120} height={16} />
                </div>

                {/* 3 simulation cards */}
                <div className="grid gap-4">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="bg-slate-900 rounded-xl p-6 flex items-center gap-5"
                        >
                            <Skeleton width={48} height={48} rounded={10} />
                            <div className="flex-1 space-y-2">
                                <Skeleton width={50} height={16} rounded={4} />
                                <Skeleton width={180} height={18} />
                                <Skeleton width={260} height={14} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}