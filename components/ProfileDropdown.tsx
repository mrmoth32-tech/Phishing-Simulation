"use client";

import { useState, useRef, useEffect } from "react";
import { signOut } from "next-auth/react";

type Props = {
    name?: string | null;
    email?: string | null;
};

export default function ProfileDropdown({ name, email }: Props) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // click outside = close
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, []);

    const initial = (name ?? email ?? "?")[0].toUpperCase();

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setOpen((o) => !o)}
                aria-haspopup="menu"
                aria-expanded={open}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold transition-colors"
            >
                {initial}
            </button>

            {open && (
                <div
                    role="menu"
                    className="absolute right-0 mt-2 w-50 rounded-lg bg-slate-800 shadow-lg z-50"
                >
                    <div className="px-4 py-3 border-b border-slate-700">
                        <p className="text-sm font-medium text-white truncate">{name}</p>
                        <p className="text-xs text-slate-400 truncate">{email}</p>
                    </div>
                    <button
                        role="menuitem"
                        onClick={() => signOut({ callbackUrl: "/login" })}
                        className="w-full px-4 py-2 text-left text-sm text-slate-300 hover:bg-red-900 hover:text-white rounded-b-lg"
                    >
                        ออกจากระบบ
                    </button>
                </div>
            )}
        </div>
    );
}