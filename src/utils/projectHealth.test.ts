import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateGrossProfit, calculateProjectHealth } from './projectHealth';

test('healthy project on budget and schedule', () => {
  const res = calculateProjectHealth({
    progress: 70,
    budget: 100,
    spent: 55,
    overdueTasks: 0,
    daysUntilDeadline: 20,
  });
  assert.equal(res.level, 'healthy');
  assert.equal(res.score, 100);
});

test('flags at_risk and critical projects properly', () => {
  const critical = calculateProjectHealth({
    progress: 40,
    budget: 100,
    spent: 115,
    overdueTasks: 3,
    daysUntilDeadline: -2,
  });
  assert.equal(critical.level, 'critical');
  assert.ok(critical.reasons.includes('budget_exceeded'));
  assert.ok(critical.reasons.includes('overdue_tasks'));
  assert.ok(critical.reasons.includes('past_deadline'));
});

test('calculates project gross profit and margin accurately', () => {
  const p = calculateGrossProfit(200, 60);
  assert.equal(p.grossProfit, 140);
  assert.equal(p.marginPercent, 70);

  const zero = calculateGrossProfit(0, 50);
  assert.equal(zero.grossProfit, -50);
  assert.equal(zero.marginPercent, 0);
});
