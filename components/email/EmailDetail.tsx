"use client";

import { ArrowLeft, Flag, Trash2, FileText } from "lucide-react";
import type { Email } from "@/lib/email-data";
import PeekLink from "@/components/PeekLink";

type Props = {
  email: Email;
  backLabel: string;
  onBack: () => void;
  onReport: () => void;
  onDelete: () => void;
  onLinkClick: () => void;
  onAttachmentClick: () => void;
};

export default function EmailDetail({
  email,
  backLabel,
  onBack,
  onReport,
  onDelete,
  onLinkClick,
  onAttachmentClick,
}: Props) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Toolbar */}
      <div className="flex shrink-0 items-center gap-1 border-b border-[#E8EAED] px-3 py-2">
        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-[#444746] hover:bg-[#E8EAED]"
        >
          <ArrowLeft size={18} />

        </button>

        <div className="ml-auto flex items-center gap-1">
          {!email.isJunk && !email.isDeleted && (
            <button
              onClick={onReport}
              className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-[#444746] hover:bg-[#E8EAED]"
            >
              <Flag size={18} />

            </button>
          )}
          {!email.isDeleted && (
            <button
              onClick={onDelete}
              className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-[#444746] hover:bg-[#E8EAED]"
            >
              <Trash2 size={18} />

            </button>
          )}
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 py-5 md:px-8">
        <h2 className="mb-5 text-[22px] leading-7 text-[#1F1F1F]">
          {email.subject}
        </h2>

        {/* Sender / recipient / date */}
        <div className="mb-6 flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#5F6368] text-base font-medium text-white">
            {email.senderName[0]}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm">
              <span className="font-bold">{email.senderName}</span>{" "}
              <span className="break-all text-xs text-[#5F6368]">
                &lt;{email.senderEmail}&gt;
              </span>
            </p>
            <p className="text-xs text-[#5F6368]">ถึง {email.to}</p>
            <p className="text-xs text-[#5F6368] sm:hidden">{email.fullDate}</p>
          </div>
          <p className="hidden shrink-0 text-xs text-[#5F6368] sm:block">
            {email.fullDate}
          </p>
        </div>

        {/* Body */}
        {email.body.map((paragraph, i) => (
          <p
            key={i}
            className="mb-4 whitespace-pre-line text-sm leading-6 text-[#202124]"
          >
            {paragraph}
          </p>
        ))}

        {/* Simulated link: hover shows real URL, like a real browser */}
        {email.link && (
          <div className="mb-4 text-sm">
            <PeekLink
              label={email.link.label}
              url={email.link.url}
              onClick={onLinkClick}
              className="text-[#1A0DAB] hover:text-[#0B57D0]"
            />
          </div>
        )}

        {/* Simulated attachment */}
        {email.attachment && (
          <div className="mt-6 border-t border-[#E8EAED] pt-4">
            <p className="mb-2 text-xs text-[#5F6368]">ไฟล์แนบ 1 ไฟล์</p>
            <button
              onClick={onAttachmentClick}
              className="flex items-center gap-3 rounded-lg border border-[#DADCE0] px-3 py-2 text-left hover:bg-[#F6F8FC]"
            >
              <FileText size={22} className="shrink-0 text-[#D93025]" />
              <span>
                <span className="block text-sm">{email.attachment.name}</span>
                <span className="block text-xs text-[#5F6368]">
                  {email.attachment.size}
                </span>
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
