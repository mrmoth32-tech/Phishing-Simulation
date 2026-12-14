
//แถวแสดงแต่ละบทสนทนา (จุดยังไม่อ่าน, รูปโปรไฟล์, ชื่อผู้ส่ง, วันที่, ตัวอย่างข้อความ)
import { ChevronRight } from "lucide-react";
import type { Conversation } from "@/lib/sms-data";


interface SmsConversationRowProps {
  conversation: Conversation;
  showDivider: boolean;
  onOpen: (id: string) => void;
}

export default function SmsConversationRow({
  conversation,
  showDivider,
  onOpen,
}: SmsConversationRowProps) {
  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "12px 16px",
          gap: 12,
          background: "#000",
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        {/* Unread dot */}
        <div
          style={{
            width: 10,
            flexShrink: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          {conversation.unread && (
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#007AFF",
              }}
            />
          )}
        </div>

        {/* Avatar + text */}
        <div
          onClick={() => onOpen(conversation.id)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flex: 1,
            minWidth: 0,
          }}
        >
          <img
            src="/icons/avatar.jpg"
            alt="avatar"
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              objectFit: "cover",
              flexShrink: 0,
            }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 2,
              }}
            >
              <span
                style={{
                  fontWeight: conversation.unread ? 700 : 400,
                  fontSize: 17,
                  flex: 1,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {conversation.sender}
              </span>
              <span
                style={{
                  color: "#8E8E93",
                  fontSize: 13,
                  flexShrink: 0,
                  marginLeft: 8,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                {conversation.date}{" "}
                <ChevronRight size={17} color="#636366" strokeWidth={2.5} />
              </span>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 15,
                color: "#8E8E93",
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                lineHeight: 1.3,
              }}
            >
              {conversation.preview}
            </p>
          </div>
        </div>
      </div>

      {showDivider && (
        <div style={{ height: 1, background: "#2C2C2E", marginLeft: 72 }} />
      )}
    </div>
  );
}