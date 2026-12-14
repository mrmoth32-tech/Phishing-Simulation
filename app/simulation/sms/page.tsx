"use client";

import StartGate from "@/components/StartGate";

import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  INITIAL_CONVERSATIONS,
  type Conversation,
  type Message,
} from "@/lib/sms-data";
import LeaveSimulationButton from "@/components/LeaveSimulationButton";
import SmsFiltersScreen from "@/components/sms/SmsFiltersScreen";
import SmsListScreen from "@/components/sms/SmsListScreen";
import SmsConversationScreen from "@/components/sms/SmsConversationScreen";
import type { Filter, FilterCounts, Screen } from "@/components/sms/types";
import FakeForm from "@/components/fakeform";

export default function SMSSimulation() {
  const { status } = useSession();
  const router = useRouter();

  const [conversations, setConversations] = useState<Conversation[]>(
    INITIAL_CONVERSATIONS.map((c) => ({ ...c }))
  );
  const [screen, setScreen] = useState<Screen>("list");
  const [filter, setFilter] = useState<Filter>("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [replyText, setReplyText] = useState("");
  const [ready, setReady] = useState(false);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [firstActionDone, setFirstActionDone] = useState(false);

  const [form, setForm] = useState<{ url: string; isPhishing: boolean } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const listScrollRef = useRef<HTMLDivElement>(null);
  const listScrollPos = useRef<number>(0);
  const recorded = useRef(new Set<string>());


  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  useEffect(() => {
    if (!ready || status !== "authenticated" || started.current) return;
    started.current = true;
    fetch("/api/attempts/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ simulationId: "sim-sms-1" }),
    })
      .then((r) => r.json())
      .then((d) => setAttemptId(d.attemptId));
  }, [status, ready]);

  useEffect(() => {
    if (screen === "list") {
      setTimeout(() => {
        if (listScrollRef.current) {
          listScrollRef.current.scrollTop = listScrollPos.current;
        }
      }, 0);
    }
  }, [screen]);


  async function recordAction(actionType: string) {
    if (!attemptId) return;
    if (!firstActionDone) setFirstActionDone(true);
    await fetch("/api/actions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attemptId, actionType }),
    });
  }

  // FIX: recordOnce already calls recordAction internally and de-dupes
  // by `${type}:${key}`. Use ONLY recordOnce for anything that should
  // count once per conversation/link — never call recordAction
  // directly alongside it, or every click/report/delete gets logged
  // twice (that's the "2 links for 1 click" bug).
  async function recordOnce(type: string, key: string) {
    const id = `${type}:${key}`;
    if (!attemptId || recorded.current.has(id)) return;
    recorded.current.add(id);
    await recordAction(type);
  }

  function openConversation(id: string) {
    listScrollPos.current = listScrollRef.current?.scrollTop ?? 0;
    setActiveId(id);
    setScreen("conversation");
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: false } : c))
    );

    const conv = conversations.find((c) => c.id === id);
    if (conv) {
      // Opening is naturally a single event per click, so a plain
      // recordAction is fine here (not part of the double-fire bug).
      recordAction(
        conv.isPhishing ? "OPENED_PHISHING_MESSAGE" : "OPENED_NORMAL_MESSAGE"
      );
    }
  }

  function handleLinkClick(url: string, isPhishing: boolean) {
    // FIX: removed the duplicate recordAction call — this was the
    // exact bug that made one link click show up as "2 links" in
    // the result screen.
    recordOnce(isPhishing ? "CLICKED_PHISHING_LINK" : "CLICKED_LINK", url);
    setForm({ url, isPhishing });
  }

  async function handleReport(id: string) {
    const conv = conversations.find((c) => c.id === id);
    if (conv) {
      // FIX: removed the duplicate recordAction call — recordOnce
      // already records it, exactly once per conversation id.
      await recordOnce(conv.isPhishing ? "REPORTED_PHISHING" : "REPORTED_NORMAL_AS_SPAM", id);
    }
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isJunk: true } : c))
    );
    if (screen === "conversation") setScreen("list");
  }

  async function handleDelete(id: string) {
    const conv = conversations.find((c) => c.id === id);
    if (conv) {
      // FIX: removed the duplicate recordAction call
      await recordOnce(conv.isPhishing ? "DELETED_PHISHING" : "DELETED_NORMAL", id);
    }
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isDeleted: true } : c))
    );
    if (screen === "conversation") setScreen("list");
  }

  function handleReply() {
    if (!replyText.trim() || !activeId) return;
    recordAction("CLICKED_LINK");
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== activeId) return c;
        const newMsg: Message = {
          id: `reply-${Date.now()}`,
          from: "me",
          text: replyText,
          time: "Now",
        };
        return { ...c, messages: [...c.messages, newMsg], preview: replyText };
      })
    );
    setReplyText("");
  }

  const activeConv = conversations.find((c) => c.id === activeId);

  const filteredList = conversations
    .filter((c) => {
      if (c.isDeleted && filter !== "deleted") return false;
      if (!c.isDeleted && filter === "deleted") return false;
      if (filter === "junk") return c.isJunk && !c.isDeleted;
      if (c.isJunk) return false;
      if (filter === "known") return c.isKnown;
      if (filter === "unknown") return !c.isKnown;
      if (filter === "unread") return c.unread;
      return true;
    })
    .filter((c) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        c.sender.toLowerCase().includes(q) ||
        (c.phone ?? "").includes(q) ||
        c.preview.toLowerCase().includes(q)
      );
    });

  const counts: FilterCounts = {
    all: conversations.filter((c) => !c.isDeleted && !c.isJunk).length,
    known: conversations.filter((c) => c.isKnown && !c.isDeleted && !c.isJunk)
      .length,
    unknown: conversations.filter(
      (c) => !c.isKnown && !c.isDeleted && !c.isJunk
    ).length,
    unread: conversations.filter((c) => c.unread && !c.isDeleted && !c.isJunk)
      .length,
    junk: conversations.filter((c) => c.isJunk && !c.isDeleted).length,
    deleted: conversations.filter((c) => c.isDeleted).length,
  };

  if (!ready) return <StartGate type="sms" onStart={() => setReady(true)} />;

  return (
    <main className="bg-black">
      <div
        style={{
          color: "#fff",
          minHeight: "100vh",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif",
          maxWidth: 430,
          margin: "0 auto",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {screen === "filters" && (
          <SmsFiltersScreen
            counts={counts}
            onSelectFilter={(nextFilter) => {
              setFilter(nextFilter);
              setScreen("list");
            }}
          />
        )}

        {screen === "conversation" && activeConv && (
          <SmsConversationScreen
            conversation={activeConv}
            totalActiveCount={counts.all}
            replyText={replyText}
            messagesEndRef={messagesEndRef}
            onBack={() => setScreen("list")}
            onReport={handleReport}
            onDelete={handleDelete}
            onLinkClick={handleLinkClick}
            onReplyChange={setReplyText}
            onReplySubmit={handleReply}
          />
        )}

        {(screen === "list" || (screen === "conversation" && !activeConv)) && (
          <SmsListScreen
            filter={filter}
            search={search}
            conversations={filteredList}
            listScrollRef={listScrollRef}
            onSearchChange={setSearch}
            onOpenFilters={() => setScreen("filters")}
            onOpenConversation={openConversation}
          />
        )}

        <LeaveSimulationButton
          attemptId={attemptId}
          firstActionDone={firstActionDone}
          resultPath="/simulation/result"
        />
      </div>
      {form && (
        <FakeForm
          {...form}
          onSubmit={() => { if (form.isPhishing) recordAction("SUBMITTED_FORM"); }}
          onClose={() => setForm(null)}
        />
      )}
    </main>
  );
}
