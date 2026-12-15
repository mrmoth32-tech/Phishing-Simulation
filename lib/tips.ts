import { CircleCheck, Link2, Lock, LucideIcon, Paperclip, Rocket, Search, ShieldCheck, TriangleAlert } from "lucide-react";

export type Tip = { icon: LucideIcon; text: string };

export function getTips(history: { actions: string[] }[]): Tip[] {
  const tips: Tip[] = [];
  const allActions = history.flatMap((h) => h.actions);
  const add = (icon: LucideIcon, text: string) => tips.push({ icon, text });

  if (history.length === 0) {
    return [{ icon: Rocket, text: "ทำแบบทดสอบเพื่อรับเคล็ดลับความปลอดภัย!" }];
  }

  if (allActions.includes("SUBMITTED_FORM")) {
    add(Lock, "ไม่ต้องกรอกข้อมูลส่วนตัวทุกครั้งที่ได้รับข้อความ");
  }
  if (allActions.includes("CLICKED_PHISHING_LINK")) {
    add(Link2, "ก่อนคลิกลิงก์ใด ๆ ให้วางเมาส์เหนือมันเพื่อดู URL จริง — เว็บไซต์หลอกมักใช้โดเมนสะกดผิด");
  }
  if (allActions.includes("OPENED_ATTACHMENT")) {
    add(Paperclip, "อย่าเปิดไฟล์แนบจากผู้ส่งที่คุณไม่รู้จัก — ทีม IT ที่เชื่อถือได้ไม่เคยขอให้รีเซ็ตรหัสผ่านผ่านไฟล์แนบอีเมล");
  }
  if (allActions.includes("INTERACTED_POPUP")) {
    add(TriangleAlert, "โปรแกรมแอนตี้ไวรัสจริงไม่แสดงคำเตือนภายในเบราว์เซอร์ — ปิดหน้าต่างป๊อปอัพที่ดูน่าสงสัยโดยไม่คลิก.");
  }
  if (allActions.includes("FALSE_REPORT") || allActions.includes("REPORTED_NORMAL_AS_SPAM")) {
    add(Search, "อย่ารีบรายงาน — ข้อความเร่งด่วนทุกข้อความไม่ได้เป็นฟิชชิง — ตรวจสอบโดยติดต่อผู้ส่งโดยตรง");
  }

  const risky = [
    "SUBMITTED_FORM",
    "CLICKED_PHISHING_LINK",
    "OPENED_ATTACHMENT",
    "INTERACTED_POPUP",
    "REPORTED_NORMAL_AS_SPAM",
    "FALSE_REPORT",
  ];
  const handled = ["REPORTED_PHISHING", "DELETED_PHISHING"];
  if (!allActions.some((a) => risky.includes(a)) && allActions.some((a) => handled.includes(a))) {
    add(ShieldCheck, "ยอดเยี่ยม! คุณหลีกเลี่ยงฟิชชิงอย่างถูกต้อง");
  }

  if (tips.length === 0) {
    add(CircleCheck, "ทำการทดสอบต่อไปเพื่อรับเคล็ดลับความปลอดภัยส่วนบุคคล");
  }

  return tips;
}
