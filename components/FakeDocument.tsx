"use client";
import { FileText, X } from "lucide-react";

export default function FakeDocument({ name, onClose }: { name: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="flex max-h-[85dvh] w-full max-w-md flex-col overflow-hidden rounded-xl bg-white text-black">
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-2 text-sm">
          <FileText className="h-4 w-4 shrink-0" />
          <span className="min-w-0 flex-1 truncate">{name}</span>
          <button type="button" onClick={onClose} aria-label="ปิด">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-1 overflow-y-auto p-6 text-sm leading-relaxed">
          <h1 className="text-center text-xl font-bold">เอกสาร....</h1>
          <p className="text-center">
            <br />เรียน ... ______________________________________________________
            <br />________________________________________________________________
            <br />_____________________________________________________________
            <br />______________________________________________________________
            <br />________________________________________________________________
            <br />_____________________________________________________________
            <br />______________________________________________________________
          </p>

          <p className="text-right">
            <br />__________________________________________________________
            <br />________________________________________________________________
            <br />________________________________________________________________
          </p>

          <p className="text-right"><br />ขอแสดงความนับถือ</p>
        </div>
      </div>
    </div>
  );
}
