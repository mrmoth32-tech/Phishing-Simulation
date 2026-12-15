"use client";

import { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import BrowserBar from "@/components/popup/BrowserBar";
import ShopHeader from "@/components/popup/ShopHeader";
import ProductGrid from "@/components/popup/ProductGrid";
import PopupRenderer from "@/components/popup/PopupRenderer";
import FakeForm from "@/components/fakeform";
import StartGate from "@/components/StartGate";
import PopupReview, { type HistoryItem, type Outcome } from "@/components/popup/PopupReview";
import LeaveSimulationButton from "@/components/LeaveSimulationButton";
import { POPUPS, DEFAULT_URL, type PopupDef } from "@/lib/popup-data";


const FIRST_DELAY = 1000; // user browses the shop first
const GAP_MIN = 2600; // next popup comes 4 to 7 seconds after the last one
const GAP_MAX = 5000; //
const BUSY_MS = 1200; // short loading after the user clicks a fake popup
export default function PopupSimulation() {
  const { status } = useSession();
  const router = useRouter();

  const [started, setStarted] = useState(false);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const attemptRef = useRef<string | null>(null);
  const [firstActionDone, setFirstActionDone] = useState(false);

  const [nextIndex, setNextIndex] = useState(0); // which popup comes next
  const [active, setActive] = useState<PopupDef | null>(null); // popup on screen
  const [busy, setBusy] = useState(false); // loading after a click
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [cart, setCart] = useState(0);
  const [formOpen, setFormOpen] = useState(false); // fake website after a click
  const [finishing, setFinishing] = useState(false);


  // ── auth guard
  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  // ── schedule the next popup. The attempt starts when popup #1 appears,
  //    so decision time = time from first popup to first reaction.
  useEffect(() => {
    if (
      status !== "authenticated" ||
      !started ||
      active ||
      busy ||
      formOpen || // wait until the form is closed
      nextIndex >= POPUPS.length
    ) {
      return;
    }
    const delay =
      nextIndex === 0 ? FIRST_DELAY : GAP_MIN + Math.random() * (GAP_MAX - GAP_MIN);

    const timer = setTimeout(async () => {
      if (!attemptRef.current) {
        const res = await fetch("/api/attempts/start", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ simulationId: "sim-popup-1" }),
        });
        const data = await res.json();
        attemptRef.current = data.attemptId;
        setAttemptId(data.attemptId);
      }
      setActive(POPUPS[nextIndex]);
    }, delay);

    return () => clearTimeout(timer);
  }, [status, started, active, busy, formOpen, nextIndex]);

  // ── popups that do not block leave by themselves. Nothing is recorded:
  //    the user did not do anything.
  useEffect(() => {
    if (!active?.autoDismissMs) return;
    const timer = setTimeout(() => endPopup("ignored"), active.autoDismissMs);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // ── record one action in the background
  async function recordAction(actionType: string) {
    const id = attemptRef.current;
    if (!id) return;
    setFirstActionDone(true);
    await fetch("/api/actions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attemptId: id, actionType }),
    });
  }

  // ── one place that ends a popup. No message is shown to the user.
  function endPopup(outcome: Outcome, actionType?: string) {
    const popup = active;
    if (!popup) return;

    setActive(null);
    setFirstActionDone(true);
    setNextIndex((i) => i + 1);
    if (actionType) recordAction(actionType);
    if (!popup.isFollowUp) setHistory((h) => [...h, { popup, outcome }]);

    if (outcome === "fell") {
      setBusy(true);
      setTimeout(() => setBusy(false), BUSY_MS);
    }
  }

  function handlePrimary() {
    if (!active) return;
    if (!active.isFake) return endPopup("closed", "IGNORED");
    if (["trap", "payment", "paypal-url"].includes(active.id)) setFormOpen(true);
    endPopup("fell", active.primaryAction);
  }

  function handleSecondary() {
    endPopup("closed", "IGNORED");
  }

  function handleClose() {
    endPopup("closed", "IGNORED");
  }

  // The big fake ✕ opens a new popup instead of closing
  function handleTrapClose() {
    if (!active?.trap) return;
    const popup = active;
    recordAction("INTERACTED_POPUP");
    setHistory((h) => [...h, { popup, outcome: "fell" }]);
    setActive({ ...popup.trap!.followUp, isFollowUp: true }); // popup index does not move yet
  }

  // Closing the tab = the safest answer to a suspicious popup
  function handleCloseTab() {
    if (!active) return;
    endPopup("tab", "IGNORED");
  }

  // Report lives in the browser menu (⋮), like a real browser
  function handleReport() {
    if (!active) return;
    endPopup("reported", active.isFake ? "REPORTED_PHISHING" : "REPORTED_NORMAL_AS_SPAM");
  }

  // ── all popups handled: show the review, then the score
  const finished = nextIndex >= POPUPS.length && !active && !busy && !formOpen;

  async function finish() {
    if (!attemptRef.current || finishing) return;
    setFinishing(true);
    const res = await fetch("/api/attempts/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attemptId: attemptRef.current }),
    });
    const data = await res.json();
    router.push(
      `/simulation/result?score=${data.score}&risk=${data.riskLevel}&attemptId=${attemptRef.current}`
    );
  }

  if (status !== "authenticated") {
    return <div className="min-h-screen bg-[#F5F5F5]" />;
  }

  if (!started) {
    return <StartGate onStart={() => setStarted(true)} />;
  }

  return (
    <div className="flex h-[100dvh] flex-col bg-[#F5F5F5] text-[#202124]">
      <BrowserBar url={DEFAULT_URL} onCloseTab={handleCloseTab} onReport={handleReport} />

      {/* Page area. Popups cover only this part. */}
      <div className="relative min-h-0 flex-1">
        <div className="h-full overflow-y-auto pb-24">
          <ShopHeader cartCount={cart} />
          <ProductGrid onAdd={() => setCart((c) => c + 1)} />
        </div>

        {active && (
          <PopupRenderer
            key={active.id}
            popup={active}
            onPrimary={handlePrimary}
            onSecondary={handleSecondary}
            onClose={handleClose}
            onTrapClose={handleTrapClose}
          />
        )}

        {busy && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-white/70">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#DADCE0] border-t-[#0E8F7E]" />
          </div>
        )}
      </div>

      {formOpen && !busy && (
        <FakeForm
          url="http://secure-shop-verify.com/login"
          isPhishing
          onSubmit={() => recordAction("SUBMITTED_FORM")}
          onClose={() => setFormOpen(false)}
        />
      )}

      {formOpen && !busy && (
        <FakeForm
          url="http://secure-shop-verify.com/login"
          isPhishing
          onSubmit={() => recordAction("SUBMITTED_FORM")}
          onClose={() => setFormOpen(false)}
        />
      )}

      {finished && history.length > 0 && (
        <PopupReview history={history} loading={finishing} onContinue={finish} />
      )}

      <LeaveSimulationButton
        attemptId={attemptId}
        firstActionDone={firstActionDone}
        resultPath="/simulation/result"
      />
    </div>
  );
}