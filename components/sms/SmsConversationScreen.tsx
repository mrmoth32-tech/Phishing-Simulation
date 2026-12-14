"use client";
//หน้าจอแชท (Header พร้อมปุ่มย้อนกลับ/Report/Delete, บอลลูนข้อความ + ลิงก์, และช่องพิมพ์ตอบกลับ)
import type { RefObject } from "react";
import { ChevronLeft, Flag, Trash } from "lucide-react";
import type { Conversation } from "@/lib/sms-data";
import PeekLink from "@/components/PeekLink";

interface SmsConversationScreenProps {
  conversation: Conversation;
  totalActiveCount: number;
  replyText: string;
  messagesEndRef: RefObject<HTMLDivElement>;
  onBack: () => void;
  onReport: (id: string) => void;
  onDelete: (id: string) => void;
  onLinkClick: (url: string, isPhishing: boolean) => void;
  onReplyChange: (value: string) => void;
  onReplySubmit: () => void;
}

export default function SmsConversationScreen({
  conversation,
  totalActiveCount,
  replyText,
  messagesEndRef,
  onBack,
  onReport,
  onDelete,
  onLinkClick,
  onReplyChange,
  onReplySubmit,
}: SmsConversationScreenProps) {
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
      <div
        style={{
          padding: "12px 10px 10px",
          background: "#1C1C1E",
          borderBottom: "1px solid #2C2C2E",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <button
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={onBack}
        >
          <ChevronLeft size={30} color="#007AFF" strokeWidth={2} />
          <span
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 0,
              fontSize: 12,
              borderRadius: 10,
              background: "#007AFF",
              cursor: "pointer",
              padding: "1px 8px",
            }}
          >
            {totalActiveCount}
          </span>
        </button>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <img
            src="/icons/avatar.jpg"
            alt="avatar"
            style={{
              width: 46,
              height: 46,
              borderRadius: "50%",
              objectFit: "cover",
              flexShrink: 0,
            }}
          />
          <span style={{ fontSize: 11, fontWeight: 400, marginTop: 4 }}>
            {conversation.sender}
          </span>
          {conversation.phone && <span>{conversation.phone}</span>}
        </div>

        <div
          style={{
            color: "#8E8E93",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
          }}
        >
          <button onClick={() => onReport(conversation.id)}>
            <Flag size={20} />
          </button>
          <button onClick={() => onDelete(conversation.id)}>
            <Trash size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {conversation.messages.map((msg, index) => (
          <div
            key={msg.id}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
            }}
          >
            <span
              style={{
                fontSize: 11,
                color: "#8E8E93",
                marginBottom: 5,
                padding: "0 4px",
                textAlign: "center",
              }}
            >
              {index === 0 ? (
                <>
                  Text Message · SMS
                  <br />
                  {msg.time}
                </>
              ) : (
                msg.time
              )}
            </span>

            <div
              style={{
                maxWidth: "75%",
                alignSelf: msg.from === "me" ? "flex-end" : "flex-start",
                background: msg.from === "me" ? "#007AFF" : "#2C2C2E",
                borderRadius:
                  msg.from === "me"
                    ? "18px 18px 4px 18px"
                    : "18px 18px 18px 4px",
                padding: "10px 14px",
                fontSize: 15,
                lineHeight: 1.4,
              }}
            >
              {msg.text}
              {/* Simu link: hover shows real URL */}
              {msg.hasLink && msg.linkUrl && (
                <div className="mt-2">
                  <PeekLink
                    label={msg.linkText ?? "คลิกที่นี่"}
                    url={msg.linkUrl}
                    onClick={() =>
                      onLinkClick(msg.linkUrl!, conversation.isPhishing)
                    }
                    className="text-blue-400"
                  />
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Reply bar */}
      <div
        style={{
          padding: "12px 16px 20px",
          display: "flex",
          gap: 10,
          alignItems: "center",
        }}
      >

        <div
          style={{
            flex: 1,
            background: "black",
            border: "1px solid #1a1a1bff",
            borderRadius: 20,
            padding: "8px 14px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <input
            value={replyText}
            onChange={(e) => onReplyChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onReplySubmit();
            }}
            placeholder="Text Message · SMS"
            style={{
              background: "none",
              border: "none",
              outline: "none",
              color: "#fff",
              fontSize: 15,
              flex: 1,
              width: "70%",
            }}
          />
        </div>

        <button
          onClick={onReplySubmit}
          disabled={!replyText.trim()}
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: replyText.trim() ? "#007AFF" : "#2C2C2E",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            flexShrink: 0,
          }}
        >
          ↑
        </button>
      </div>
    </div>
  );
}
