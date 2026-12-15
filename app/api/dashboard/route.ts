import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { calculateOverallScore, getRiskLevel } from "@/lib/scoring";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const attempts = await db.simulationAttempt.findMany({
      where: { userId: session.user.id, isComplete: true },
      include: {
        simulation: true,
        actions: true,
        riskScore: true,
      },
      orderBy: { completedAt: "desc" },
    });

    // No sims yet — return null
    const scores = attempts
      .map((a) => a.riskScore?.score)
      .filter((s): s is number => s !== undefined);

    // No sims yet — return null  
    const hasData = scores.length > 0;
    const overallScore = hasData ? calculateOverallScore(scores) : null;
    const overallRisk = hasData ? getRiskLevel(overallScore!) : null;

    // Per-type averages
    const byType: Record<string, number[]> = { SMS: [], EMAIL: [], POPUP: [] };
    attempts.forEach((a) => {
      const type = a.simulation.type;
      if (a.riskScore) byType[type].push(a.riskScore.score);
    });

    const actionStats = {
      totalReported: 0,
      totalDeleted: 0,
      correctReports: 0,
      correctDeletes: 0,
      wrongReports: 0,
    };

    attempts.forEach((a) => {
      a.actions.forEach((act) => {
        if (act.actionType === "REPORTED_PHISHING") {
          actionStats.totalReported++;
          actionStats.correctReports++;
        }
        if (act.actionType === "REPORTED_NORMAL_AS_SPAM") {
          actionStats.totalReported++;
          actionStats.wrongReports++;
        }
        if (act.actionType === "DELETED_PHISHING") {
          actionStats.totalDeleted++;
          actionStats.correctDeletes++;
        }
        if (act.actionType === "DELETED_NORMAL") {
          actionStats.totalDeleted++;
        }
      });
    });

    return NextResponse.json({
      overallScore,
      overallRisk,
      completedCount: attempts.length,
      typeAverages: {
        SMS: byType.SMS.length > 0 ? calculateOverallScore(byType.SMS) : null,
        EMAIL: byType.EMAIL.length > 0 ? calculateOverallScore(byType.EMAIL) : null,
        POPUP: byType.POPUP.length > 0 ? calculateOverallScore(byType.POPUP) : null,
      },
      actionStats,
      history: attempts.map((a) => ({
        id: a.id,
        simulationTitle: a.simulation.title,
        simulationType: a.simulation.type,
        score: a.riskScore?.score ?? 0,
        riskLevel: a.riskScore?.riskLevel ?? "HIGH",
        completedAt: a.completedAt,
        actions: a.actions.map((x) => x.actionType),
        decisionTime: a.decisionTime,
        completionTime: a.completionTime,
        reportTime: a.reportTime,
      })),
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}