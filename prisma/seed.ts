import { PrismaClient, SimType } from "@prisma/client";

const prisma = new PrismaClient();

const SIMULATIONS = [
  { id: "sim-sms-1", type: SimType.SMS, title: "ข้อความ SMS", description: "ตรวจสอบข้อความในกล่องข้อความมือถือ" },
  { id: "sim-email-1", type: SimType.EMAIL, title: "อีเมล", description: "ตรวจสอบอีเมลในกล่องจดหมาย" },
  { id: "sim-popup-1", type: SimType.POPUP, title: "เว็บไซต์ช้อปปิ้งออนไลน์", description: "ท่องเว็บไซต์ร้านค้าออนไลน์" },
];

async function main() {
  for (const s of SIMULATIONS) {
    await prisma.simulation.upsert({
      where: { id: s.id },
      update: { title: s.title, description: s.description }, // now it updates old rows
      create: { ...s, content: {} },
    });
  }
  console.log("Seed done.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());