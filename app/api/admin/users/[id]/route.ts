import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { calculateOverallScore, getRiskLevel } from "@/lib/scoring";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    // server-side admin check
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const user = await db.user.findUnique({
      where: { id: params.id },
      include: {
        attempts: {
          where: { isComplete: true },
          include: { simulation: true, riskScore: true, actions: true },
          orderBy: { completedAt: "desc" },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const scores = user.attempts
      .map((a) => a.riskScore?.score)
      .filter((s): s is number => s !== undefined);

    const overallScore = scores.length > 0 ? calculateOverallScore(scores) : null;
    const overallRisk = overallScore !== null ? getRiskLevel(overallScore) : null;

    const byType: Record<string, number[]> = { SMS: [], EMAIL: [], POPUP: [] };
    user.attempts.forEach((a) => {
      if (a.riskScore) byType[a.simulation.type].push(a.riskScore.score);
    });
    const avg = (arr: number[]) => (arr.length > 0 ? calculateOverallScore(arr) : null);

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
      overallScore,
      overallRisk,
      completedCount: user.attempts.length,
      typeAverages: {
        SMS: avg(byType.SMS),
        EMAIL: avg(byType.EMAIL),
        POPUP: avg(byType.POPUP),
      },
      history: user.attempts.map((a) => ({
        id: a.id,
        simulationTitle: a.simulation.title,
        simulationType: a.simulation.type,
        score: a.riskScore?.score ?? 0,
        riskLevel: a.riskScore?.riskLevel ?? "HIGH",
        completedAt: a.completedAt,
        decisionTime: a.decisionTime,
        completionTime: a.completionTime,
        reportTime: a.reportTime,
        actions: a.actions.map((x) => x.actionType),
      })),
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
