"use client";

import { Inbox, Star, ShieldAlert, Trash2 } from "lucide-react";

export type Folder = "inbox" | "starred" | "spam" | "trash";

type Props = {
  folder: Folder;
  inboxUnread: number;
  spamCount: number;
  open: boolean; // mobile drawer state
  onSelect: (folder: Folder) => void;
  onClose: () => void;
};

const ITEMS = [
  { key: "inbox", label: "กล่องจดหมาย", icon: Inbox },
  { key: "starred", label: "ติดดาว", icon: Star },
  { key: "spam", label: "จดหมายขยะ", icon: ShieldAlert },
  { key: "trash", label: "ถังขยะ", icon: Trash2 },
] as const;

export default function Sidebar({
  folder,
  inboxUnread,
  spamCount,
  open,
  onSelect,
  onClose,
}: Props) {
  const counts: Record<Folder, number> = {
    inbox: inboxUnread,
    starred: 0,
    spam: spamCount,
    trash: 0,
  };

  return (
    <>
      {/* Dark backdrop, mobile drawer only */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/30 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`${open
            ? "fixed inset-y-0 left-0 z-40 flex w-64 pt-16 shadow-lg"
            : "hidden"
          } shrink-0 flex-col bg-[#F6F8FC] pr-3 md:static md:flex md:w-48 md:pt-2 md:shadow-none lg:w-64`}
      >
        <nav className="flex flex-col gap-0.5">
          {ITEMS.map(({ key, label, icon: Icon }) => {
            const active = folder === key;
            const count = counts[key];
            return (
              <button
                key={key}
                onClick={() => {
                  onSelect(key);
                  onClose();
                }}
                className={`flex h-8 items-center gap-4 rounded-r-full pl-5 pr-3 text-sm ${active
                    ? "bg-[#D3E3FD] font-bold text-[#041E49]"
                    : "text-[#444746] hover:bg-[#E8EAED]"
                  }`}
              >
                <Icon size={18} />
                <span className="flex-1 text-left">{label}</span>
                {count > 0 && (
                  <span className={`text-xs ${active ? "font-bold" : ""}`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
