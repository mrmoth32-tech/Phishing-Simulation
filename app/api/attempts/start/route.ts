import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const simulationId = body?.simulationId;

    if (
      typeof simulationId !== "string" ||
      simulationId.length === 0 ||
      simulationId.length > 100
    ) {
      return NextResponse.json({ error: "simulationId required" }, { status: 400 });
    }

    const simulation = await db.simulation.findUnique({
      where: { id: simulationId },
    });

    if (!simulation || !simulation.isActive) {
      return NextResponse.json({ error: "Simulation not found" }, { status: 404 });
    }

    const attempt = await db.simulationAttempt.create({
      data: { userId: session.user.id, simulationId },
    });

    return NextResponse.json({ attemptId: attempt.id });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
