export type HealthLevel = 'healthy' | 'at_risk' | 'critical';

export interface ProjectHealthInput {
  progress: number;
  budget: number;
  spent: number;
  overdueTasks: number;
  daysUntilDeadline: number;
}

export interface ProjectHealthResult {
  score: number;
  level: HealthLevel;
  budgetRatio: number;
  reasons: string[];
}

export function calculateProjectHealth(input: ProjectHealthInput): ProjectHealthResult {
  let score = 100;
  const reasons: string[] = [];

  const budgetRatio = input.budget > 0 ? input.spent / input.budget : 0;
  if (budgetRatio > 1.0) {
    score -= 30;
    reasons.push('budget_exceeded');
  } else if (budgetRatio > 0.85 && input.progress < 80) {
    score -= 18;
    reasons.push('budget_pace_high');
  }

  if (input.overdueTasks > 0) {
    const penalty = Math.min(35, input.overdueTasks * 10);
    score -= penalty;
    reasons.push('overdue_tasks');
  }

  if (input.daysUntilDeadline < 0 && input.progress < 100) {
    score -= 35;
    reasons.push('past_deadline');
  } else if (input.daysUntilDeadline <= 7 && input.progress < 75) {
    score -= 20;
    reasons.push('tight_deadline');
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  const level: HealthLevel = score >= 75 ? 'healthy' : score >= 45 ? 'at_risk' : 'critical';

  return { score, level, budgetRatio, reasons };
}

export function calculateGrossProfit(revenue: number, expenses: number): {
  grossProfit: number;
  marginPercent: number;
} {
  const grossProfit = revenue - expenses;
  const marginPercent = revenue > 0 ? Math.round((grossProfit / revenue) * 1000) / 10 : 0;
  return { grossProfit, marginPercent };
}
