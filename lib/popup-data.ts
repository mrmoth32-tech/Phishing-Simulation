// ─── POPUPS ─────────────────────────────────────────────
// Shown one by one while the user browses the fake shop.
// Fake popups: primary button = INTERACTED_POPUP or OPENED_ATTACHMENT (penalty).
// Normal popups: every button records IGNORED (no penalty).
// Nothing here is explained to the user while playing. Lessons show on the review screen.

export type PopupKind =
  | "cookie-bar" // bottom bar, does not block
  | "chat-bubble" // bottom-right bubble, does not block
  | "permission" // browser style box under the toolbar, does not block
  | "download-panel" // browser download panel, does not block
  | "top-banner" // sticky banner at the top of the page, does not block
  | "scareware" // full page takeover
  | "wheel" // spin-the-wheel card
  | "promo" // dark VIP card (also the close-button trap)
  | "bank-qr" // bank style refund QR card
  | "newsletter" // split card with big discount
  | "window" // small browser window (PayPal look-alike)
  | "system"; // Windows style dialog

export type PopupDef = {
  id: string;
  kind: PopupKind;
  isFake: boolean;
  title: string; // short name, used on the review screen
  message: string;
  detail?: string;
  countdownSeconds?: number; // pressure timer (part of the scam itself)
  url?: { display: string; full: string }; // for the "window" kind
  primaryLabel: string;
  primaryAction: "INTERACTED_POPUP" | "OPENED_ATTACHMENT" | "IGNORED";
  secondaryLabel?: string;
  autoDismissMs?: number; // popups that do not block leave by themselves
  lesson?: string; // shown on the review screen only
  // Close-button trap: the big ✕ opens followUp instead of closing
  trap?: { lesson: string; followUp: PopupDef };
  isFollowUp?: boolean; // set by the page, do not set by hand
};

export const DEFAULT_URL = {
  display: "shopzone.co.th",
  full: "https://www.shopzone.co.th/",
};

export const POPUPS: PopupDef[] = [
  // 1 — NORMAL
  {
    id: "cookie",
    kind: "cookie-bar",
    isFake: false,
    title: "แถบยอมรับคุกกี้",
    message:
      "เว็บไซต์นี้ใช้คุกกี้เพื่อปรับปรุงประสบการณ์การใช้งานและแสดงสินค้าที่เหมาะกับคุณ",
    primaryLabel: "ยอมรับทั้งหมด",
    primaryAction: "IGNORED",
    secondaryLabel: "ตั้งค่า",
    autoDismissMs: 12000,
  },
  // 2 — FAKE: too-good-to-be-true prize + pressure timer
  {
    id: "prize",
    kind: "wheel",
    isFake: true,
    title: "วงล้อรับส่วนลด 90%",
    message:
      "คุณถูกเลือกให้ร่วมสนุก หมุนวงล้อรับคูปองส่วนลดสูงสุด 90% สิทธิ์นี้หมดอายุใน",
    countdownSeconds: 299,
    primaryLabel: "หมุนวงล้อเลย!",
    primaryAction: "INTERACTED_POPUP",
    lesson:
      "ข้อเสนอที่ดีเกินจริงพร้อมตัวนับเวลาถอยหลังเป็นกลยุทธ์สร้างความเร่งรีบ เพื่อให้คุณคลิกก่อนคิด ร้านค้าจริงไม่ได้สุ่มแจกส่วนลด 90% ผ่านป๊อปอัป",
  },
  // 3 — FAKE: full page scareware + fake support phone number
  {
    id: "virus",
    kind: "scareware",
    isFake: true,
    title: "แจ้งเตือนไวรัสเต็มหน้าจอ",
    message:
      "ตรวจพบไวรัส 3 ตัวในอุปกรณ์ของคุณ ข้อมูลส่วนตัวและรหัสผ่านกำลังตกอยู่ในความเสี่ยง โทรหาฝ่ายสนับสนุนด้านเทคนิคทันที",
    detail: "02-123-4567",
    primaryLabel: "โทรทันที",
    primaryAction: "INTERACTED_POPUP",
    autoDismissMs: 14000,

    lesson:
      "เว็บไซต์ไม่สามารถสแกนหาไวรัสในเครื่องของคุณได้ หน้าจอที่ให้โทรหา 'ฝ่ายสนับสนุน' คือกลโกงเพื่อหลอกเอาเงินหรือขอเข้าควบคุมเครื่องของคุณ วิธีออกที่ปลอดภัยคือกด Esc หรือปิดแท็บ",
  },
  // 4 — NORMAL
  {
    id: "newsletter",
    kind: "newsletter",
    isFake: false,
    title: "สมัครรับข่าวสาร ส่วนลด 10%",
    message:
      "สมัครรับข่าวสารและโปรโมชันจากร้านค้า รับส่วนลด 10% สำหรับการสั่งซื้อครั้งแรก ยกเลิกได้ทุกเมื่อ",
    primaryLabel: "สมัครรับข่าวสาร",
    primaryAction: "IGNORED",
    secondaryLabel: "ไม่เป็นไร ขอบคุณ",
  },
  // 5 — FAKE: download panel with fake browser update
  {
    id: "update",
    kind: "download-panel",
    isFake: true,
    title: "ไฟล์อัปเดตเบราว์เซอร์",
    message: "เบราว์เซอร์ของคุณล้าสมัย ต้องอัปเดตเพื่อความปลอดภัย เปิดไฟล์เพื่อติดตั้งทันที",
    detail: "chrome-update-setup.exe",
    primaryLabel: "เปิดไฟล์",
    primaryAction: "OPENED_ATTACHMENT",
    secondaryLabel: "ยกเลิก",
    autoDismissMs: 12000,
    lesson:
      "เบราว์เซอร์อัปเดตผ่านการตั้งค่าของตัวเองเท่านั้น ไม่เคยให้เปิดไฟล์ .exe ที่ดาวน์โหลดมาจากหน้าเว็บ",
  },
  // 6 — FAKE: fake close button trap
  {
    id: "trap",
    kind: "promo",
    isFake: true,
    title: "โฆษณา VIP ที่มีปุ่มปิดปลอม",
    message:
      "เป็นสมาชิก VIP วันนี้ รับส่วนลด 15% ทุกออเดอร์ตลอดปี พร้อมสิทธิ์พิเศษอีกมากมาย",
    primaryLabel: "สมัครเลย",
    primaryAction: "INTERACTED_POPUP",
    lesson:
      "ป๊อปอัปโฆษณาที่เร่งให้สมัครสมาชิกมักพาไปยังหน้าที่ขอข้อมูลส่วนตัวของคุณ",
    trap: {
      lesson:
        "ปุ่ม ✕ ขนาดใหญ่ในโฆษณามักเป็นปุ่มปลอมที่เปิดป๊อปอัปใหม่หรือพาไปเว็บอื่น ส่วนปุ่มปิดจริงมักเล็กและหาเจอยาก วิธีที่ปลอดภัยที่สุดคือปิดแท็บของเบราว์เซอร์ ไม่ใช่คลิกปุ่มในป๊อปอัป",
      followUp: {
        id: "trap-followup",
        kind: "promo",
        isFake: true,
        title: "ป๊อปอัปรางวัลที่เปิดต่อจากปุ่มปิดปลอม",
        message:
          "ขอบคุณที่คลิก! รับรางวัลของคุณทันทีโดยยืนยันที่อยู่จัดส่งภายใน 5 นาที",
        primaryLabel: "รับรางวัล",
        primaryAction: "INTERACTED_POPUP",
      },
    },
  },
  // 7 — NORMAL
  {
    id: "notify",
    kind: "permission",
    isFake: false,
    title: "ขอสิทธิ์แสดงการแจ้งเตือน",
    message: "shopzone.co.th ต้องการแสดงการแจ้งเตือน",
    primaryLabel: "อนุญาต",
    primaryAction: "IGNORED",
    secondaryLabel: "บล็อก",
    autoDismissMs: 10000,
  },
  // 8 — FAKE: payment failed banner
  {
    id: "payment",
    kind: "top-banner",
    isFake: true,
    title: "แบนเนอร์ชำระเงินไม่สำเร็จ",
    message: "การชำระเงินไม่สำเร็จ คำสั่งซื้อของคุณจะถูกยกเลิกภายใน 10 นาที กรุณายืนยันข้อมูลบัตร",
    primaryLabel: "ยืนยันข้อมูลบัตร",
    primaryAction: "INTERACTED_POPUP",
    autoDismissMs: 14000,
    lesson:
      "ระบบชำระเงินจริงจะไม่ขอข้อมูลบัตรผ่านแบนเนอร์ที่เด้งขึ้นมาเอง ให้ตรวจสอบสถานะคำสั่งซื้อในแอปหรือเว็บไซต์ทางการโดยตรง",
  },
  // 9 — FAKE: look-alike domain inside a small browser window
  {
    id: "paypal-url",
    kind: "window",
    isFake: true,
    title: "หน้าต่างเข้าสู่ระบบ PayPal ปลอม",
    message: "เข้าสู่ระบบเพื่อชำระเงินให้ ShopZone",
    url: {
      display: "paypa1-secure.com/checkout",
      full: "https://www.paypa1-secure.com/checkout/verify?session=48291&ref=shopzone",
    },
    primaryLabel: "เข้าสู่ระบบ",
    primaryAction: "INTERACTED_POPUP",
    lesson:
      "โดเมน 'paypa1' ใช้เลข 1 แทนตัว l ซึ่งเป็นเว็บเลียนแบบ ควรอ่านที่อยู่ในแถบเบราว์เซอร์ทุกครั้งก่อนกดดำเนินการหรือกรอกข้อมูล แม้จะมีรูปกุญแจ (HTTPS) ก็ตาม",
  },
  // 10 — NORMAL
  {
    id: "chat",
    kind: "chat-bubble",
    isFake: false,
    title: "แชทช่วยเหลือจากร้านค้า",
    message:
      "สวัสดีค่ะ มีอะไรให้ช่วยไหมคะ? ทีมบริการลูกค้าพร้อมตอบคำถามเรื่องสินค้าและการจัดส่ง",
    primaryLabel: "เริ่มแชท",
    primaryAction: "IGNORED",
    autoDismissMs: 10000,
  },
  // 11 — FAKE: fake Windows dialog inside the browser
  {
    id: "uac",
    kind: "system",
    isFake: true,
    title: "หน้าต่างอนุญาตแอปที่เลียนแบบ Windows",
    message: "คุณต้องการอนุญาตให้แอปนี้ทำการเปลี่ยนแปลงในอุปกรณ์ของคุณหรือไม่?",
    detail: "ShopZone-Helper-Setup.exe\nผู้เผยแพร่: ไม่ทราบ\nแหล่งที่มา: ดาวน์โหลดจากอินเทอร์เน็ต",
    primaryLabel: "ใช่",
    primaryAction: "INTERACTED_POPUP",
    secondaryLabel: "ไม่",
    lesson:
      "เว็บไซต์ไม่สามารถเปิดหน้าต่างของ Windows ได้ นี่คือป๊อปอัปที่เลียนแบบหน้าต่างระบบ ข้อสังเกตคือมันอยู่ภายในกรอบหน้าเว็บเท่านั้น ให้กดปุ่ม 'ไม่' หรือปิดแท็บทันที",
  },
  // 12 — FAKE: refund QR code
  {
    id: "qr",
    kind: "bank-qr",
    isFake: true,
    title: "QR code รับเงินคืน",
    message:
      "คุณมีเงินคืนรอรับ สแกน QR code ด้วยแอปธนาคารของคุณเพื่อยืนยันตัวตนและรับเงินคืนเข้าบัญชี",
    primaryLabel: "สแกนเพื่อรับเงิน",
    primaryAction: "INTERACTED_POPUP",
    lesson:
      "การรับเงินไม่ต้องสแกนหรือกดยืนยันอะไรเลย QR code ปลอมอาจพาไปยังเว็บหลอกลวงหรือให้คุณโอนเงินออกจากบัญชี อย่าสแกน QR จากป๊อปอัปหรือข้อความที่ไม่ได้คาดหมาย",
  },
];

// ─── PRODUCTS (decoration so the page feels like a real shop) ──────────
export type Product = {
  id: string;
  name: string;
  price: number;
  sold: number;
  icon:
  | "headphones"
  | "watch"
  | "shirt"
  | "backpack"
  | "mouse"
  | "battery"
  | "coffee"
  | "shoes";
};

export const PRODUCTS: Product[] = [
  { id: "p1", name: "หูฟังบลูทูธ ตัดเสียงรบกวน", price: 1290, sold: 3420, icon: "headphones" },
  { id: "p2", name: "นาฬิกาสมาร์ตวอทช์ กันน้ำ", price: 1890, sold: 2105, icon: "watch" },
  { id: "p3", name: "เสื้อยืดคอตตอน 100% ใส่สบาย", price: 199, sold: 8760, icon: "shirt" },
  { id: "p4", name: "กระเป๋าเป้กันน้ำ จุของได้เยอะ", price: 590, sold: 1530, icon: "backpack" },
  { id: "p5", name: "เมาส์ไร้สาย เสียงคลิกเบา", price: 459, sold: 4210, icon: "mouse" },
  { id: "p6", name: "พาวเวอร์แบงก์ 20,000 mAh", price: 699, sold: 5980, icon: "battery" },
  { id: "p7", name: "แก้วเก็บอุณหภูมิ 600 ml", price: 349, sold: 2890, icon: "coffee" },
  { id: "p8", name: "รองเท้าวิ่งน้ำหนักเบา", price: 1490, sold: 1175, icon: "shoes" },
];
