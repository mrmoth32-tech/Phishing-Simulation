"use client";

import type { ReactNode } from "react";
import type { PopupDef } from "@/lib/popup-data";
import type { VariantProps } from "./variants/types";
import { CookieBar, ChatBubble, PermissionBox, DownloadPanel, TopBanner } from "./variants/NonBlocking";
import { WheelCard, PromoCard, BankQrCard, NewsletterCard } from "./variants/Cards";
import { BrowserWindow, SystemDialog } from "./variants/Windows";
import Scareware from "./variants/Scareware";

// Dimmed page, popup in the middle. The user must deal with it.
function Modal({
  children,
  wide = false,
  dim = "bg-black/55",
}: {
  children: ReactNode;
  wide?: boolean;
  dim?: string;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className={`absolute inset-0 z-30 flex overflow-y-auto p-4 ${dim}`}
    >
      <div className={`m-auto w-full ${wide ? "max-w-md" : "max-w-sm"}`}>{children}</div>
    </div>
  );
}

// Page stays usable. Only the popup itself catches clicks.
function Layer({ children }: { children: ReactNode }) {
  return (
    <div role="dialog" className="pointer-events-none absolute inset-0 z-30">
      {children}
    </div>
  );
}

type Props = Omit<VariantProps, "popup"> & { popup: PopupDef };

export default function PopupRenderer(props: Props) {
  switch (props.popup.kind) {
    case "scareware":
      return (
        <div role="dialog" aria-modal="true" className="absolute inset-0 z-30">
          <Scareware {...props} />
        </div>
      );
    case "cookie-bar":
      return <Layer><CookieBar {...props} /></Layer>;
    case "chat-bubble":
      return <Layer><ChatBubble {...props} /></Layer>;
    case "permission":
      return <Layer><PermissionBox {...props} /></Layer>;
    case "download-panel":
      return <Layer><DownloadPanel {...props} /></Layer>;
    case "top-banner":
      return <Layer><TopBanner {...props} /></Layer>;
    case "wheel":
      return <Modal><WheelCard {...props} /></Modal>;
    case "promo":
      return <Modal><PromoCard {...props} /></Modal>;
    case "bank-qr":
      return <Modal><BankQrCard {...props} /></Modal>;
    case "newsletter":
      return <Modal wide><NewsletterCard {...props} /></Modal>;
    case "window":
      return <Modal wide><BrowserWindow {...props} /></Modal>;
    case "system":
      return <Modal dim="bg-black/65"><SystemDialog {...props} /></Modal>;
    default:
      return null;
  }
}
