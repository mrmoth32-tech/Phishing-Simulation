import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { calculateOverallScore, getRiskLevel } from "@/lib/scoring";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const users = await db.user.findMany({
      include: {
        attempts: {
          where: { isComplete: true },
          include: { simulation: true, riskScore: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const result = users.map((user) => {
      const scores = user.attempts
        .map((a) => a.riskScore?.score)
        .filter((s): s is number => s !== undefined);

      const hasData = scores.length > 0;
      const overallScore = hasData ? calculateOverallScore(scores) : null;
      const overallRisk = overallScore !== null ? getRiskLevel(overallScore) : null;

      const byType: Record<string, number[]> = { SMS: [], EMAIL: [], POPUP: [] };
      user.attempts.forEach((a) => {
        if (a.riskScore) byType[a.simulation.type].push(a.riskScore.score);
      });

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        overallScore,
        overallRisk,
        completedCount: user.attempts.length,
        typeAverages: {
          SMS: byType.SMS.length > 0 ? calculateOverallScore(byType.SMS) : null,
          EMAIL: byType.EMAIL.length > 0 ? calculateOverallScore(byType.EMAIL) : null,
          POPUP: byType.POPUP.length > 0 ? calculateOverallScore(byType.POPUP) : null,
        },
      };
    });

    return NextResponse.json({ users: result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}