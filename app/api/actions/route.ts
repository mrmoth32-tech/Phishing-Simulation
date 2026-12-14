import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import type { ActionType, SimType } from "@prisma/client";

const MAX_ACTIONS_PER_ATTEMPT = 300; // stops spam

// Which actions each simulation is allowed to send
// FIX: removed duplicate "DELETED_PHISHING" entry
const MESSAGE_ACTIONS = [
  "OPENED_NORMAL_MESSAGE",
  "OPENED_PHISHING_MESSAGE",
  "CLICKED_LINK",
  "CLICKED_PHISHING_LINK",
  "REPORTED_PHISHING",
  "REPORTED_NORMAL_AS_SPAM",
  "DELETED_NORMAL",
  "DELETED_PHISHING",
  "SUBMITTED_FORM",
];

const ALLOWED: Record<SimType, string[]> = {
  SMS: MESSAGE_ACTIONS,
  EMAIL: [...MESSAGE_ACTIONS, "OPENED_ATTACHMENT"],
  POPUP: [
    "INTERACTED_POPUP",
    "OPENED_ATTACHMENT",
    "REPORTED_PHISHING",
    "REPORTED_NORMAL_AS_SPAM",
    "IGNORED",
    "SUBMITTED_FORM",
  ],
};

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return fail("Unauthorized", 401);

    const body = await req.json().catch(() => null);
    const attemptId = body?.attemptId;
    const actionType = body?.actionType;

    if (typeof attemptId !== "string" || typeof actionType !== "string") {
      return fail("attemptId and actionType required", 400);
    }

    const attempt = await db.simulationAttempt.findUnique({
      where: { id: attemptId },
      include: { simulation: true, _count: { select: { actions: true } } },
    });

    if (!attempt) return fail("Attempt not found", 404);
    if (attempt.userId !== session.user.id) return fail("Forbidden", 403);
    if (attempt.isComplete) return fail("Attempt already complete", 400);

    if (!ALLOWED[attempt.simulation.type].includes(actionType)) {
      return fail("Action not allowed for this simulation", 400);
    }
    if (attempt._count.actions >= MAX_ACTIONS_PER_ATTEMPT) {
      return fail("Too many actions", 429);
    }

    const seconds = Math.floor((Date.now() - attempt.startedAt.getTime()) / 1000);

    await db.userAction.create({
      data: { attemptId, actionType: actionType as ActionType },
    });

    // time tracking: first action = decision time, first report = report time
    const times: { decisionTime?: number; reportTime?: number } = {};
    if (attempt._count.actions === 0 && attempt.decisionTime === null) {
      times.decisionTime = seconds;
    }
    if (actionType === "REPORTED_PHISHING" && attempt.reportTime === null) {
      times.reportTime = seconds;
    }
    if (Object.keys(times).length > 0) {
      await db.simulationAttempt.update({ where: { id: attemptId }, data: times });
    }

    return NextResponse.json({ message: "Action recorded" });
  } catch (err) {
    console.error(err);
    return fail("Server error", 500);
  }
}
