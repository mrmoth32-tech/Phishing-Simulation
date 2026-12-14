"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Inbox } from "lucide-react";
import EmailRow from "./EmailRow";
import type { Email } from "@/lib/email-data";

const PAGE_SIZE = 50;

type Props = {
  emails: Email[];
  folderLabel: string;
  isInbox: boolean;
  emptyText: string;
  onOpen: (id: string) => void;
  onToggleStar: (id: string) => void;
};

export default function EmailList({
  emails,
  folderLabel,
  isInbox,
  emptyText,
  onOpen,
  onToggleStar,
}: Props) {
  const [page, setPage] = useState(0);

  const lastPage = Math.max(0, Math.ceil(emails.length / PAGE_SIZE) - 1);
  const current = Math.min(page, lastPage);
  const start = current * PAGE_SIZE;
  const items = emails.slice(start, start + PAGE_SIZE);

  const range =
    emails.length === 0
      ? "0"
      : `${start + 1}–${start + items.length} จาก ${emails.length}`;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Tab + pagination */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#E8EAED] pl-2 pr-3">
        <div className="flex h-12 items-center gap-3 border-b-[3px] border-[#0B57D0] px-4 text-sm font-medium text-[#0B57D0]">
          {isInbox && <Inbox size={18} />}
          {isInbox ? "หลัก" : folderLabel}
        </div>

        <div className="flex items-center gap-1 text-xs text-[#5F6368]">
          <span className="mr-2">{range}</span>
          <button
            aria-label="ใหม่กว่า"
            disabled={current === 0}
            onClick={() => setPage(current - 1)}
            className="rounded-full p-1.5 enabled:hover:bg-[#E8EAED] disabled:opacity-40"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            aria-label="เก่ากว่า"
            disabled={current >= lastPage}
            onClick={() => setPage(current + 1)}
            className="rounded-full p-1.5 enabled:hover:bg-[#E8EAED] disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Rows */}
      <div className="flex-1 overflow-y-auto">
        {items.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#5F6368]">{emptyText}</p>
        ) : (
          items.map((email) => (
            <EmailRow
              key={email.id}
              email={email}
              onOpen={onOpen}
              onToggleStar={onToggleStar}
            />
          ))
        )}
      </div>
    </div>
  );
}
