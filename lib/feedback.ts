import { CircleCheck, CircleX, Hourglass, Link2, LucideIcon, Paperclip, Search, ShieldCheck, TriangleAlert } from "lucide-react";

export type Item = { icon: LucideIcon; text: string };
export type ActionSummary = { good: Item[]; bad: Item[]; tips: Item[] };

export function buildFeedback(actions: string[]): ActionSummary {
  const good: Item[] = [];
  const bad: Item[] = [];
  const tips: Item[] = [];
  const count = (type: string) => actions.filter((a) => a === type).length;

  if (count("REPORTED_PHISHING") > 0) {
    good.push({ icon: CircleCheck, text: `รายงานข้อความฟิชชิ่งถูกต้อง ${count("REPORTED_PHISHING")} รายการ` });
  }
  if (count("DELETED_PHISHING") > 0) {
    good.push({ icon: CircleCheck, text: `ลบข้อความฟิชชิ่ง ${count("DELETED_PHISHING")} รายการโดยไม่โต้ตอบ` });
  }
  if (count("OPENED_NORMAL_MESSAGE") > 0) {
    good.push({ icon: CircleCheck, text: `เปิดอ่านข้อความปกติ ${count("OPENED_NORMAL_MESSAGE")} รายการอย่างปลอดภัย` });
  }

  if (count("OPENED_ATTACHMENT") > 0) {
    bad.push({ icon: CircleX, text: `เปิดไฟล์แนบที่น่าสงสัย ${count("OPENED_ATTACHMENT")} ไฟล์` });
    tips.push({ icon: Paperclip, text: "อย่าเปิดไฟล์แนบที่คุณไม่ได้คาดหมายว่าจะได้รับ แม้จะมาจากชื่อที่คุณรู้จัก ควรยืนยันกับผู้ส่งผ่านช่องทางอื่นก่อน" });
  }
  if (count("CLICKED_PHISHING_LINK") > 0) {
    bad.push({ icon: CircleX, text: `คลิกลิงก์ฟิชชิ่ง ${count("CLICKED_PHISHING_LINK")} ลิงก์` });
    tips.push({ icon: Link2, text: "อย่าคลิกลิงก์ในข้อความที่ไม่คาดคิด แม้จะดูเร่งด่วน ให้ตรวจสอบโดยเข้าเว็บไซต์ทางการด้วยตัวเองโดยตรง" });
  }
  if (count("REPORTED_NORMAL_AS_SPAM") > 0) {
    bad.push({ icon: TriangleAlert, text: `รายงานข้อความที่ถูกต้อง ${count("REPORTED_NORMAL_AS_SPAM")} รายการว่าเป็นสแปม` });
    tips.push({ icon: Search, text: "ก่อนรายงาน ควรตรวจสอบผู้ส่งให้ดี ข้อความเร่งด่วนไม่ได้เป็นฟิชชิ่งเสมอไป" });
  }
  if (count("OPENED_PHISHING_MESSAGE") > 0 && count("REPORTED_PHISHING") === 0 && count("DELETED_PHISHING") === 0) {
    tips.push({ icon: Hourglass, text: "คุณเปิดข้อความที่น่าสงสัยแต่ไม่ได้รายงานหรือลบ ควรดำเนินการกับเนื้อหาที่น่าสงสัยเสมอ" });
  }
  if (count("SUBMITTED_FORM") > 0) {
    bad.push({ icon: CircleX, text: "กรอกข้อมูลในเว็บปลอม" });
  }
  if (bad.length === 0) {
    tips.push({ icon: ShieldCheck, text: "ยอดเยี่ยม! คุณระบุความพยายามฟิชชิ่งทั้งหมดในการจำลองนี้ได้ถูกต้อง" });
  }

  return { good, bad, tips };
}
