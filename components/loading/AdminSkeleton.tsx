import { Skeleton } from "@/components/loading/Skeleton";

export function AdminSkeleton() {
    return (
        <div className="min-h-screen bg-slate-950 text-white">
            {/* Nav */}
            <nav className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
                <div>
                    <Skeleton width={80} height={36} />
                </div>
                <div className="flex gap-3">
                    <Skeleton width={95} height={36} />
                    <Skeleton width={36} height={36} rounded={99} />
                </div>
            </nav>

            <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
                {/* Title */}
                <div className="space-y-2">
                    <Skeleton width={200} height={36} />
                    <Skeleton width={70} height={16} />
                </div>

                {/* Summary cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div
                            key={i}
                            className="bg-slate-900 rounded-xl p-5 space-y-2.5">
                            <Skeleton width={70} height={14} />
                            <Skeleton width={40} height={40} />
                            <Skeleton width={50} height={8} />
                        </div>

                    ))}
                </div>

                {/* Filter bar */}
                <div className="flex gap-2 flex-wrap">
                    <Skeleton width={340} height={36} />
                    <Skeleton width={150} height={36} />
                </div>

                {/* Table */}
                <div className="bg-slate-900 rounded-xl overflow-x-auto">
                    <table className="w-full text-sm min-w-[700px]">
                        <thead>
                            <tr className="border-b border-slate-800">
                                <th className="px-4 py-3 text-left"><Skeleton width={60} height={22} /></th>
                                <th className="px-4 py-3 text-left"><Skeleton width={60} height={22} /></th>
                                <th className="px-4 py-3 text-left"><Skeleton width={60} height={22} /></th>
                                <th className="px-4 py-3 text-left"><Skeleton width={60} height={22} /></th>
                                <th className="px-4 py-3 text-left"><Skeleton width={60} height={22} /></th>
                                <th className="px-4 py-3 text-left"><Skeleton width={60} height={22} /></th>
                                <th className="px-4 py-3 text-left"><Skeleton width={60} height={22} /></th>
                            </tr>
                        </thead>
                        <tbody>
                            {Array.from({ length: 5 }, (_, i) => (
                                <tr key={i} className="border-b border-slate-800 last:border-0">
                                    <td className="px-4 py-3 space-y-1.5">
                                        <Skeleton width={120} height={16} />
                                        <Skeleton width={160} height={12} />
                                    </td>
                                    <td className="px-4 py-3"><Skeleton width={55} height={20} /></td>
                                    <td className="px-4 py-3"><Skeleton width={64} height={22} rounded={6} /></td>
                                    <td className="px-4 py-3"><Skeleton width={32} height={18} /></td>
                                    <td className="px-4 py-3"><Skeleton width={32} height={18} /></td>
                                    <td className="px-4 py-3"><Skeleton width={32} height={18} /></td>
                                    <td className="px-4 py-3"><Skeleton width={32} height={18} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}