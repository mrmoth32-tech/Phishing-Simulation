import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function bad(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") return bad("Invalid request");

    const { name, email, password } = body as Record<string, unknown>;
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return bad("All fields required");
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 1 || cleanName.length > 50) {
      return bad("Name must be 1-50 characters");
    }
    if (cleanEmail.length > 254 || !EMAIL_RE.test(cleanEmail)) {
      return bad("Invalid email");
    }
    // bcrypt only reads the first 72 bytes, so 72 is the sensible max
    if (password.length < 8 || password.length > 72) {
      return bad("Password must be 8-72 characters");
    }

    const existing = await db.user.findUnique({ where: { email: cleanEmail } });
    if (existing) return bad("Email already in use");

    const hashed = await bcrypt.hash(password, 10);

    // role is never taken from the request: always USER (database default)
    const user = await db.user.create({
      data: { name: cleanName, email: cleanEmail, password: hashed },
    });

    return NextResponse.json(
      { message: "Account created", userId: user.id },
      { status: 201 }
    );
  } catch (err) {
    // two people registering the same email at the same moment
    if ((err as { code?: string })?.code === "P2002") {
      return bad("Email already in use");
    }
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
