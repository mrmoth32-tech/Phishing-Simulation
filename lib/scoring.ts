import { ActionType, RiskLevel } from "@prisma/client";

// set action type score
const PENALTIES: Partial<Record<ActionType, number>> = {
  SUBMITTED_FORM: 50,
  CLICKED_PHISHING_LINK: 30,
  OPENED_ATTACHMENT: 25,
  INTERACTED_POPUP: 20,
  FALSE_REPORT: 10,
  REPORTED_NORMAL_AS_SPAM: 10,
  CLICKED_LINK: 0,
  IGNORED: 0,
  DELETED_NORMAL: 0,
  OPENED_NORMAL_MESSAGE: 0,
  OPENED_PHISHING_MESSAGE: 0,
  //bonus
  REPORTED_PHISHING: 0,
  DELETED_PHISHING: 0,
};

// calc score (100 - worst action type, offset by good-behavior bonus)
export function calculateScore(actions: ActionType[]): number {
  const seen = new Set<ActionType>();
  let lost = 0;
  let bonus = 0;

  for (const action of actions) {
    const penalty = PENALTIES[action] ?? 0;
    lost += seen.has(action) ? penalty / 2 : penalty;
    seen.add(action);

    if (action === "REPORTED_PHISHING") bonus += 10;
    if (action === "DELETED_PHISHING") bonus += 5;
  }

  bonus = Math.min(bonus, 20, lost * 0.5);
  let score = Math.round(100 - Math.min(lost - bonus, 100));

  if (seen.has("SUBMITTED_FORM")) score = Math.min(score, 49);
  else if (
    ["CLICKED_PHISHING_LINK", "OPENED_ATTACHMENT", "INTERACTED_POPUP"].some(
      (a) => seen.has(a as ActionType)
    )
  ) {
    score = Math.min(score, 79);
  }

  return Math.max(0, score);
}

// risk level
export function getRiskLevel(score: number): RiskLevel {
  if (score >= 80) return RiskLevel.LOW;
  if (score >= 50) return RiskLevel.MEDIUM;
  return RiskLevel.HIGH;
}

export function calculateOverallScore(scores: number[]): number {
  if (scores.length === 0) return 0;
  const sum = scores.reduce((a, b) => a + b, 0);
  return Math.round(sum / scores.length);
}
