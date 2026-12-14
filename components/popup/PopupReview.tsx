"use client";

import { Check, X } from "lucide-react";
import type { PopupDef } from "@/lib/popup-data";

export type Outcome = "fell" | "reported" | "closed" | "ignored" | "tab";
export type HistoryItem = { popup: PopupDef; outcome: Outcome };

const OUTCOME_TEXT: Record<Outcome, string> = {
  fell: "คุณคลิกหรือทำตามป๊อปอัปนี้",
  reported: "คุณรายงานป๊อปอัปนี้",
  closed: "คุณปิดหรือตอบรับป๊อปอัปนี้",
  ignored: "คุณปล่อยผ่านโดยไม่โต้ตอบ",
  tab: "คุณปิดแท็บ",
};

type Verdict = "good" | "bad" | "neutral";

function verdictOf(item: HistoryItem): Verdict {
  if (item.popup.isFake) return item.outcome === "fell" ? "bad" : "good";
  return item.outcome === "reported" ? "bad" : "neutral";
}

const STYLES: Record<Verdict, { circle: string; label: string }> = {
  good: { circle: "bg-[#188038] text-white", label: "รับมือถูกต้อง" },
  bad: { circle: "bg-[#D93025] text-white", label: "ควรทำต่างออกไป" },
  neutral: { circle: "bg-[#9AA0A6] text-white", label: "ไม่มีอันตราย" },
};

type Props = {
  history: HistoryItem[];
  loading: boolean;
  onContinue: () => void;
};

export default function PopupReview({ history, loading, onContinue }: Props) {


  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-slate-950 text-white">
      <div className="mx-auto max-w-2xl px-4 py-8 pb-28">
        <h1 className=" text-2xl font-bold">สรุปป๊อปอัปที่คุณเจอ</h1>


        <ul className="mt-6 space-y-3">
          {history.map(({ popup, outcome }, i) => {
            const verdict = verdictOf({ popup, outcome });
            const style = STYLES[verdict];
            const lesson = popup.trap?.lesson ?? popup.lesson;

            return (
              <li key={popup.id} className="rounded-[28px] bg-slate-800 p-4 shadow-[0_30px_70px_rgba(28,43,74,0.15)] sm:px-10">
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${style.circle}`}
                  >
                    {verdict === "bad" ? <X size={16} /> : <Check size={16} />}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold">
                      {i + 1}. {popup.title}
                    </p>
                    <p className="mt-0.5 text-xs ">
                      {popup.isFake ? "หลอกลวง" : "ปกติ"} · {OUTCOME_TEXT[outcome]} ·{" "}
                      {style.label}
                    </p>

                    {popup.isFake && lesson && (
                      <p className="mt-1 rounded-[28px] bg-slate-700 p-4 text-xs leading-5 ">
                        {lesson}
                      </p>
                    )}
                    {!popup.isFake && outcome === "reported" && (
                      <p className="mt-1 rounded-[28px] bg-slate-700 p-4 text-xs leading-5 ">
                        ป๊อปปกติ ไม่จำเป็นต้องรายงาน
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="fixed inset-x-0 bottom-0 bg-slate-900 p-3">
        <div className="mx-auto max-w-2xl">
          <button
            onClick={onContinue}
            disabled={loading}
            className="mx-auto flex h-12 w-full items-center justify-center gap-2 
              rounded-full bg-[#1F2A6B] text-base 
              font-semibold text-white transition-colors 
              hover:bg-[#18225A]">
            ดูคะแนน
          </button>
        </div>
      </div>
    </div>
  );
}
