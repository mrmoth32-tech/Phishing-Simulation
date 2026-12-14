import { Skeleton } from "@/components/loading/Skeleton";

export function AdminUserDetailSkeleton() {
    return (
        <div className="min-h-screen bg-slate-950 text-white">
            <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
                {/* Back link */}
                <Skeleton width={110} height={18} />

                {/* User info */}
                <div className="space-y-2">
                    <Skeleton width={180} height={28} />
                    <Skeleton width={220} height={18} />
                    <Skeleton width={130} height={14} />
                </div>

                {/* Score cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
                        <Skeleton width={90} height={14} />
                        <Skeleton width={60} height={40} />
                        <Skeleton height={8} rounded={99} />
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
                        <Skeleton width={80} height={14} />
                        <Skeleton width={90} height={36} rounded={6} />
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
                        <Skeleton width={120} height={14} />
                        <Skeleton width={50} height={40} />
                    </div>
                </div>

                {/* SMS vs Email vs Popup */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                    <Skeleton width={180} height={20} />
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex justify-between">
                                    <Skeleton width={50} height={14} />
                                    <Skeleton width={45} height={14} />
                                </div>
                                <Skeleton height={8} rounded={99} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Simulation History */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                    <Skeleton width={160} height={20} />
                    <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="border border-slate-800 rounded-lg p-4 space-y-3"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1.5">
                                        <Skeleton width={180} height={16} />
                                        <Skeleton width={150} height={12} />
                                    </div>
                                    <div className="flex flex-col items-end space-y-1.5">
                                        <Skeleton width={40} height={28} />
                                        <Skeleton width={56} height={20} rounded={6} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800">
                                    {[1, 2, 3].map((col) => (
                                        <div
                                            key={col}
                                            className="flex flex-col items-center space-y-1.5"
                                        >
                                            <Skeleton width={80} height={12} />
                                            <Skeleton width={36} height={16} />
                                        </div>
                                    ))}
                                </div>

                                <div className="flex gap-1.5 pt-1">
                                    <Skeleton width={120} height={22} rounded={6} />
                                    <Skeleton width={100} height={22} rounded={6} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
