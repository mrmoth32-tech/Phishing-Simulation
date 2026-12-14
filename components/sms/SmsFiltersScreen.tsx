"use client";
//หน้าจอกรองข้อความ (All Messages, Known Senders, Unknown Senders, Unread Messages, Junk Message, Recently Deleted)
import {
  MessageCircle,
  CircleUserRound,
  CircleQuestionMark,
  BellDot,
  ArchiveX,
  Trash,
  ChevronRight,
} from "lucide-react";
import type { Filter, FilterCounts } from "./types";

interface SmsFiltersScreenProps {
  counts: FilterCounts;
  onSelectFilter: (filter: Filter) => void;
}

const MAIN_FILTERS: {
  label: string;
  key: Filter;
  icon: React.ReactNode;
}[] = [
    { label: "All Messages", key: "all", icon: <MessageCircle size={20} color="#007AFF" /> },
    { label: "Known Senders", key: "known", icon: <CircleUserRound size={20} color="#007AFF" /> },
    { label: "Unknown Senders", key: "unknown", icon: <CircleQuestionMark size={20} color="#007AFF" /> },
    { label: "Unread Messages", key: "unread", icon: <BellDot size={20} color="#007AFF" /> },
  ];

export default function SmsFiltersScreen({
  counts,
  onSelectFilter,
}: SmsFiltersScreenProps) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "#000",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "60px 16px 16px", background: "#000" }}>
        <h1 style={{ fontSize: 34, fontWeight: 700, margin: 0 }}>Messages</h1>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 16px 32px" }}>
        {/* Main group */}
        <div
          style={{
            background: "#1C1C1E",
            borderRadius: 12,
            overflow: "hidden",
            marginBottom: 36,
          }}
        >
          {MAIN_FILTERS.map((item, i, arr) => (
            <div key={item.key}>
              <div
                onClick={() => onSelectFilter(item.key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "12px 16px",
                  cursor: "pointer",
                  gap: 12,
                }}
              >
                <div>{item.icon}</div>
                <span style={{ flex: 1, fontSize: 17 }}>{item.label}</span>
                <span style={{ color: "#8f8f8fff", fontSize: 15 }}>
                  {counts[item.key]}
                </span>
                <ChevronRight size={19} color="#636366" />
              </div>
              {i < arr.length - 1 && (
                <div style={{ height: 1, background: "#2C2C2E", marginLeft: 60 }} />
              )}
            </div>
          ))}
        </div>

        {/* Junk */}
        <div
          style={{
            background: "#1C1C1E",
            borderRadius: 12,
            overflow: "hidden",
            marginBottom: 20,
          }}
        >
          <div
            onClick={() => onSelectFilter("junk")}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 16px",
              cursor: "pointer",
              gap: 12,
            }}
          >
            <div>
              <ArchiveX size={20} color="#007AFF" />
            </div>
            <span style={{ flex: 1, fontSize: 17 }}>Junk Message</span>
            {counts.junk > 0 && (
              <span style={{ color: "#8f8f8fff", fontSize: 15 }}>
                {counts.junk}
              </span>
            )}
            <ChevronRight size={19} color="#636366" />
          </div>
        </div>

        {/* Deleted */}
        <div style={{ background: "#1C1C1E", borderRadius: 12, overflow: "hidden" }}>
          <div
            onClick={() => onSelectFilter("deleted")}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 16px",
              cursor: "pointer",
              gap: 12,
            }}
          >
            <div>
              <Trash size={20} color="#007AFF" />
            </div>
            <span style={{ flex: 1, fontSize: 17 }}>Recently Deleted</span>
            {counts.deleted > 0 && (
              <span style={{ color: "#8f8f8fff", fontSize: 15 }}>
                {counts.deleted}
              </span>
            )}
            <ChevronRight size={19} color="#636366" />
          </div>
        </div>
      </div>
    </div>
  );
}
