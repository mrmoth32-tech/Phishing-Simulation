"use client";
import { useRef, useState } from "react";

export default function PeekLink({ label, url, onClick, className = "" }: {
  label: string;
  url: string;
  onClick: () => void;
  className?: string;
}) {
  const [peek, setPeek] = useState(false);
  const held = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const stop = () => window.clearTimeout(timer.current);

  return (
    <span className="block">
      <button
        type="button"
        title={url}
        className={`select-none underline [-webkit-touch-callout:none] ${className}`}
        onPointerDown={() => {
          held.current = false;
          setPeek(false);
          timer.current = window.setTimeout(() => {
            held.current = true;
            setPeek(true);
          }, 500);
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
        onPointerLeave={stop}
        onContextMenu={(e) => e.preventDefault()}
        onClick={() => {
          if (held.current) {
            held.current = false; // hold = peek only
            return;
          }
          onClick();
        }}
      >
        {label}
      </button>
      {peek && <span className="mt-1 block break-all text-xs opacity-70">{url}</span>}

    </span>
  );
}
