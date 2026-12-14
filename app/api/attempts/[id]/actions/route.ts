import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const attempt = await db.simulationAttempt.findUnique({
      where: { id: params.id },
      include: { actions: true, simulation: true },
    });

    // only the owner can read their own attempt
    if (!attempt || attempt.userId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json({
      actions: attempt.actions.map((a) => a.actionType),
      simulationType: attempt.simulation.type, // "SMS" | "EMAIL" | "POPUP"
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
