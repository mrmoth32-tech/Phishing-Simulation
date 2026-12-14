"use client";

import { Star } from "lucide-react";
import type { Email } from "@/lib/email-data";

type Props = {
  email: Email;
  onOpen: (id: string) => void;
  onToggleStar: (id: string) => void;
};

export default function EmailRow({ email, onOpen, onToggleStar }: Props) {
  const weight = email.unread ? "font-bold" : "font-normal";

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(email.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter") onOpen(email.id);
      }}
      className={`flex h-10 cursor-pointer items-center gap-2 border-b border-[#E8EAED] px-3 text-sm hover:bg-[#EAF1FB] hover:shadow-sm ${email.unread ? "bg-white" : "bg-[#F2F6FC]"
        }`}
    >
      <input
        type="checkbox"
        aria-label="เลือกอีเมล"
        onClick={(e) => e.stopPropagation()}
        className="hidden h-4 w-4 shrink-0 accent-[#1A73E8] sm:block"
      />

      <button
        aria-label="ติดดาว"
        onClick={(e) => {
          e.stopPropagation();
          onToggleStar(email.id);
        }}
        className="shrink-0 text-[#5F6368]"
      >
        <Star
          size={18}
          className={email.starred ? "fill-[#F4B400] text-[#F4B400]" : ""}
        />
      </button>

      <span className={`w-28 shrink-0 truncate sm:w-44 lg:w-56 ${weight}`}>
        {email.senderName}
      </span>

      <span className="min-w-0 flex-1 truncate">
        <span className={weight}>{email.subject}</span>
        <span className="text-[#5F6368]"> - {email.preview}</span>
      </span>

      <span className={`w-14 shrink-0 text-right text-xs ${weight}`}>
        {email.date}
      </span>
    </div>
  );
}
