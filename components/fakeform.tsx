"use client";
import { useState } from "react";

export default function FakeForm({ url, isPhishing, onSubmit, onClose }: {
    url: string;
    isPhishing: boolean;
    onSubmit: () => void;
    onClose: () => void;
}) {
    const [sent, setSent] = useState(false);
    const input = "w-full rounded border border-slate-300 px-3 py-2";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-sm rounded-xl bg-white p-5 text-black">
                <p className="mb-3 truncate rounded bg-slate-100 px-2 py-1 text-xs">{url}</p>
                {sent ? (
                    <p className={"text-green-700 text-center"}>
                        "ทำรายการสำเร็จ"
                    </p>
                ) : (
                    <form
                        className="space-y-3"
                        onSubmit={(e) => { e.preventDefault(); setSent(true); onSubmit(); }}
                    >
                        <h2 className="font-bold">ยืนยันตัวตน</h2>
                        <input className={input} placeholder="ชื่อผู้ใช้" autoComplete="off" required />
                        <input className={input} type="password" placeholder="รหัสผ่าน" autoComplete="new-password" required />
                        <button className="w-full rounded bg-blue-700 py-2 text-white">ยืนยัน</button>
                    </form>
                )}
                <button type="button" onClick={onClose} className="mt-3 w-full text-sm underline">ปิด</button>
            </div>
        </div>
    );
}

