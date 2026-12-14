import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { calculateScore, getRiskLevel } from "@/lib/scoring";
import type { ActionType } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const attemptId = body?.attemptId;
    if (typeof attemptId !== "string") {
      return NextResponse.json({ error: "attemptId required" }, { status: 400 });
    }

    const attempt = await db.simulationAttempt.findUnique({
      where: { id: attemptId },
      include: { actions: true },
    });

    if (!attempt) {
      return NextResponse.json({ error: "Attempt not found" }, { status: 404 });
    }
    if (attempt.userId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const now = new Date();
    const completionSeconds = Math.floor(
      (now.getTime() - attempt.startedAt.getTime()) / 1000
    );

    // Atomic: only the FIRST request can finish the attempt.
    // A double click or a second request gets count 0.
    const done = await db.simulationAttempt.updateMany({
      where: { id: attemptId, userId: session.user.id, isComplete: false },
      data: { isComplete: true, completedAt: now, completionTime: completionSeconds },
    });
    if (done.count === 0) {
      return NextResponse.json({ error: "Already complete" }, { status: 400 });
    }

    // Score is always calculated here on the server, never taken from the browser
    const actionTypes = attempt.actions.map((a) => a.actionType as ActionType);
    const score = calculateScore(actionTypes);
    const riskLevel = getRiskLevel(score);

    await db.riskScore.create({ data: { attemptId, score, riskLevel } });

    return NextResponse.json({ score, riskLevel });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
