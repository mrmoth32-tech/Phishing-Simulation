"use client";
//หน้าจอรายการข้อความ, ช่องค้นหา และหน้าว่าง
import type { RefObject } from "react";
import {
  ChevronLeft,
  MoreHorizontal,
  SquarePen,
  Search,
  MessageCircleDashed,
} from "lucide-react";
import type { Conversation } from "@/lib/sms-data";
import type { Filter } from "./types";
import SmsConversationRow from "./SmsConversationRow";

interface SmsListScreenProps {
  filter: Filter;
  search: string;
  conversations: Conversation[];
  listScrollRef: RefObject<HTMLDivElement>;
  onSearchChange: (value: string) => void;
  onOpenFilters: () => void;
  onOpenConversation: (id: string) => void;
}

const FILTER_TITLES: Record<Filter, string> = {
  all: "Messages",
  known: "Known",
  unknown: "Unknown",
  unread: "Unread",
  junk: "Junk Messages",
  deleted: "Recently Deleted",
};

export default function SmsListScreen({
  filter,
  search,
  conversations,
  listScrollRef,
  onSearchChange,
  onOpenFilters,
  onOpenConversation,
}: SmsListScreenProps) {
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
      {/* Header */}
      <div style={{ padding: "10px 16px 8px", background: "#000" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <button
            onClick={onOpenFilters}
            style={{
              background: "none",
              border: "none",
              color: "#007AFF",
              fontSize: 17,
              cursor: "pointer",
              padding: 0,
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <ChevronLeft size={25} /> Filters
          </button>
          <div style={{ display: "flex", gap: 20 }}>
            <MoreHorizontal size={22} color="#007AFF" />
            <SquarePen size={20} color="#007AFF" />
          </div>
        </div>

        <h1 style={{ fontSize: 34, fontWeight: 700, margin: "0 0 12px" }}>
          {FILTER_TITLES[filter]}
        </h1>

        {/* Search */}
        <div
          style={{
            background: "#2C2C2E",
            borderRadius: 12,
            padding: "8px 12px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 8,
          }}
        >
          <Search size={16} color="#8E8E93" />
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search"
            style={{
              background: "none",
              border: "none",
              outline: "none",
              color: "#fff",
              fontSize: 15,
              flex: 1,
            }}
          />
          {search && (
            <button
              onClick={() => onSearchChange("")}
              style={{
                background: "none",
                border: "none",
                color: "#8E8E93",
                cursor: "pointer",
                fontSize: 16,
              }}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* List */}
      <div ref={listScrollRef} style={{ flex: 1, overflowY: "auto" }}>
        {conversations.length === 0 ? (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: 50,
              }}
            >
              <MessageCircleDashed
                size={120}
                color="#8E8E93"
                strokeWidth={1.5}
              />
            </div>
            <p
              style={{
                display: "flex",
                justifyContent: "center",
                fontSize: 17,
                color: "#8E8E93",
                marginTop: 20,
              }}
            >
              No Messages
            </p>
          </div>
        ) : (
          conversations.map((conv, i) => (
            <SmsConversationRow
              key={conv.id}
              conversation={conv}
              showDivider={i < conversations.length - 1}
              onOpen={onOpenConversation}
            />
          ))
        )}
      </div>
    </div>
  );
}
