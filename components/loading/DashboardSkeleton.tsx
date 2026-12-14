import { Skeleton } from "@/components/loading/Skeleton";

export function DashboardSkeleton() {
    return (
        <div className="min-h-screen bg-slate-950 text-white">
            {/* Nav */}
            <nav className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Skeleton width={130} height={22} />
                </div>
                <div className="flex items-center gap-4">
                    <Skeleton width={110} height={36} rounded={8} />
                    <Skeleton width={36} height={36} rounded={99} />
                </div>
            </nav>

            <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
                {/* Header */}
                <div className="space-y-2">
                    <Skeleton width={180} height={28} />
                    <Skeleton width={240} height={16} />
                </div>

                {/* Score cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Overall Score */}
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
                        <Skeleton width={80} height={14} />
                        <Skeleton width={60} height={40} />
                        <Skeleton height={8} rounded={99} />
                    </div>

                    {/* Risk Level */}
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
                        <Skeleton width={100} height={14} />
                        <Skeleton width={140} height={32} />
                        <Skeleton width={150} height={14} />
                    </div>

                    {/* Simulations Done */}
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
                        <Skeleton width={110} height={14} />
                        <Skeleton width={50} height={40} />
                        <Skeleton width={36} height={14} />
                    </div>
                </div>

                {/* Your Actions */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                    <Skeleton width={140} height={18} />
                    <div className="grid grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div
                                key={i}
                                className="bg-slate-800 rounded-lg p-4 flex flex-col items-center space-y-2"
                            >
                                <Skeleton width={40} height={28} />
                                <Skeleton width={90} height={12} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tips */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
                    <Skeleton width={180} height={18} />
                    <Skeleton height={48} />
                    <Skeleton height={48} />
                </div>

                {/* Performance by type */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                    <Skeleton width={160} height={18} />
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

                {/* History */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                    <Skeleton width={140} height={18} />
                    <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="border border-slate-800 rounded-lg p-4 space-y-3"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1.5">
                                        <Skeleton width={180} height={16} />
                                        <Skeleton width={120} height={12} />
                                    </div>
                                    <div className="flex flex-col items-end space-y-1.5">
                                        <Skeleton width={44} height={32} />
                                        <Skeleton width={76} height={20} rounded={6} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800">
                                    {[1, 2].map((col) => (
                                        <div
                                            key={col}
                                            className="flex flex-col items-center space-y-1.5"
                                        >
                                            <Skeleton width={85} height={12} />
                                            <Skeleton width={48} height={16} />
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    <Skeleton width={110} height={20} rounded={6} />
                                    <Skeleton width={95} height={20} rounded={6} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}