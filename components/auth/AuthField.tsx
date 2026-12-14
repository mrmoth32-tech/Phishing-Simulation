"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type Props = {
  id: string;
  label: string; // read by screen readers, hidden on screen
  type: string;
  value: string;
  onChange: (value: string) => void;
  icon: LucideIcon;
  placeholder: string;
  autoComplete?: string;
  inputMode?: "email" | "text";
  minLength?: number;
  trailing?: ReactNode; // for example the show / hide password button
};

export default function AuthField({
  id,
  label,
  type,
  value,
  onChange,
  icon: Icon,
  placeholder,
  autoComplete,
  inputMode,
  minLength,
  trailing,
}: Props) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Icon
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white"
      />
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        minLength={minLength}
        required
        className="h-12 w-full rounded-full bg-slate-700   pl-11 pr-12 text-base text-white outline-none placeholder:text-gray-300 focus:border-[#1C2B4A] focus:ring-2 focus:ring-[#E8B84B]/60"
      />
      {trailing && (
        <div className="absolute right-1.5 top-1/2 -translate-y-1/2">{trailing}</div>
      )}
    </div>
  );
}
