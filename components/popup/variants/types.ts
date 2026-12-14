import type { PopupDef } from "@/lib/popup-data";

export type VariantProps = {
  popup: PopupDef;
  onPrimary: () => void;
  onSecondary: () => void;
  onClose: () => void; // the real close
  onTrapClose?: () => void; // the fake big ✕ (promo trap only)
};
