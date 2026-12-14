"use client";

import StartGate from "@/components/StartGate";

import { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Sidebar, { type Folder } from "@/components/email/Sidebar";
import TopBar from "@/components/email/TopBar";
import EmailList from "@/components/email/EmailList";
import EmailDetail from "@/components/email/EmailDetail";
import FakeForm from "@/components/fakeform";
import FakeDocument from "@/components/FakeDocument";
import BackToSimulationsButton from "@/components/LeaveSimulationButton";
import { INITIAL_EMAILS, type Email } from "@/lib/email-data";

const FOLDER_LABELS: Record<Folder, string> = {
  inbox: "กล่องจดหมาย",
  starred: "ติดดาว",
  spam: "จดหมายขยะ",
  trash: "ถังขยะ",
};

export default function EmailSimulation() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [emails, setEmails] = useState<Email[]>(() =>
    INITIAL_EMAILS.map((e) => ({ ...e }))
  );
  const [folder, setFolder] = useState<Folder>("inbox");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState<{ url: string; isPhishing: boolean } | null>(null);
  const [docName, setDocName] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [firstActionDone, setFirstActionDone] = useState(false);
  const started = useRef(false); // stop double attempt in dev mode
  const recorded = useRef(new Set<string>());


  // ── auth guard
  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  // ── start attempt (once)
  useEffect(() => {
    if (!ready || status !== "authenticated" || started.current) return;
    started.current = true;
    fetch("/api/attempts/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ simulationId: "sim-email-1" }),
    })
      .then((r) => r.json())
      .then((d) => setAttemptId(d.attemptId));
  }, [status, ready]);

  // ── record one action in the background
  async function recordAction(actionType: string) {
    if (!attemptId) return;
    setFirstActionDone(true);
    await fetch("/api/actions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attemptId, actionType }),
    });
  }

  // FIX: recordOnce already calls recordAction internally and de-dupes
  // by `${type}:${key}`. Use ONLY recordOnce for anything that should
  // count once per message/link/attachment — never call recordAction
  // directly alongside it, or every click/report/delete gets logged
  // twice (that's the "2 links for 1 click" bug).
  async function recordOnce(type: string, key: string) {
    const id = `${type}:${key}`;
    if (!attemptId || recorded.current.has(id)) return;
    recorded.current.add(id);
    await recordAction(type);
  }

  const selected = emails.find((e) => e.id === selectedId) ?? null;

  // ── handlers
  function openEmail(id: string) {
    const email = emails.find((e) => e.id === id);
    if (!email) return;
    setSelectedId(id);
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, unread: false } : e)));
    // Opening is naturally a single event per click, so a plain
    // recordAction is fine here (not part of the double-fire bug).
    recordAction(email.isPhishing ? "OPENED_PHISHING_MESSAGE" : "OPENED_NORMAL_MESSAGE");
  }

  function toggleStar(id: string) {
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, starred: !e.starred } : e)));
  }

  async function reportEmail() {
    if (!selected) return;
    const { id, isPhishing } = selected;
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, isJunk: true } : e)));
    setSelectedId(null);
    // FIX: removed the duplicate recordAction call — recordOnce
    // already records it, exactly once per email id.
    await recordOnce(isPhishing ? "REPORTED_PHISHING" : "REPORTED_NORMAL_AS_SPAM", id);
  }

  async function deleteEmail() {
    if (!selected) return;
    const { id, isPhishing } = selected;
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, isDeleted: true } : e)));
    setSelectedId(null);
    // FIX: removed the duplicate recordAction call
    await recordOnce(isPhishing ? "DELETED_PHISHING" : "DELETED_NORMAL", id);
  }

  function clickLink() {
    if (!selected?.link) return;
    const { url } = selected.link;
    const { isPhishing } = selected;
    // FIX: removed the duplicate recordAction call — this was the
    // exact bug that made one link click show up as "2 links" in
    // the result screen.
    recordOnce(isPhishing ? "CLICKED_PHISHING_LINK" : "CLICKED_LINK", url);
    setForm({ url, isPhishing });
  }

  function openAttachment() {
    if (!selected?.attachment) return;
    // legit attachment: no penalty, no action recorded
    if (selected.isPhishing) {
      // FIX: removed the duplicate recordAction call
      recordOnce("OPENED_ATTACHMENT", selected.attachment.name);
    }
    setDocName(selected.attachment.name);
  }

  // ── what the list shows
  const q = search.trim().toLowerCase();
  const visible = emails
    .filter((e) => {
      if (folder === "trash") return e.isDeleted;
      if (e.isDeleted) return false;
      if (folder === "spam") return e.isJunk;
      if (e.isJunk) return false;
      if (folder === "starred") return e.starred;
      return true; // inbox
    })
    .filter(
      (e) =>
        !q ||
        [e.senderName, e.senderEmail, e.subject, e.preview, e.body.join(" ")].some((t) =>
          t.toLowerCase().includes(q)
        )
    );

  const inboxUnread = emails.filter((e) => !e.isDeleted && !e.isJunk && e.unread).length;
  const spamCount = emails.filter((e) => e.isJunk && !e.isDeleted).length;

  if (status !== "authenticated") {
    return <div className="min-h-screen bg-[#F6F8FC]" />;
  }

  if (!ready) return <StartGate type="email" onStart={() => setReady(true)} />;

  return (
    <div className="flex h-[100dvh] flex-col bg-[#F6F8FC] text-[#202124]">
      <TopBar
        search={search}
        onSearch={(v) => {
          setSearch(v);
          setSelectedId(null);
        }}
        onMenu={() => setMenuOpen(true)}
        userInitial={(session?.user?.name?.[0] ?? "U").toUpperCase()}
      />

      <div className="flex min-h-0 flex-1">
        <Sidebar
          folder={folder}
          inboxUnread={inboxUnread}
          spamCount={spamCount}
          open={menuOpen}
          onSelect={(f) => {
            setFolder(f);
            setSelectedId(null);
          }}
          onClose={() => setMenuOpen(false)}
        />

        <main className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-tl-lg bg-white md:mr-3">
          {selected ? (
            <EmailDetail
              email={selected}
              backLabel={`กลับไปที่${FOLDER_LABELS[folder]}`}
              onBack={() => setSelectedId(null)}
              onReport={reportEmail}
              onDelete={deleteEmail}
              onLinkClick={clickLink}
              onAttachmentClick={openAttachment}
            />
          ) : (
            <EmailList
              emails={visible}
              folderLabel={FOLDER_LABELS[folder]}
              isInbox={folder === "inbox"}
              emptyText={
                q ? "ไม่พบอีเมลที่ตรงกับการค้นหา" : `ไม่มีอีเมลใน${FOLDER_LABELS[folder]}`
              }
              onOpen={openEmail}
              onToggleStar={toggleStar}
            />
          )}
        </main>
      </div>

      {form && (
        <FakeForm
          {...form}
          onSubmit={() => {
            if (form.isPhishing) recordAction("SUBMITTED_FORM");
          }}
          onClose={() => setForm(null)}
        />
      )}
      {docName && <FakeDocument name={docName} onClose={() => setDocName(null)} />}

      <BackToSimulationsButton
        attemptId={attemptId}
        firstActionDone={firstActionDone}
        resultPath="/simulation/result"
      />
    </div>
  );
}
