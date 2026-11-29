// ============================================================
// CareerPilot AI — Skill Engine (pure functions)
// ============================================================
import type { SkillId, SelfLevel, AssessmentAttempt, SkillGap, Severity, Career, LevelLabel } from '../types';
import { QUESTIONS } from '../data/questions';
import { GAP_THRESHOLDS, SELF_LEVEL_SCORE } from '../data/constants';
import { clamp, safeDivide, scoreToLabel } from './format';

/** Self-rating score mapping */
export function selfLevelToScore(level: SelfLevel | undefined): number {
  if (!level) return 0;
  return SELF_LEVEL_SCORE[level] ?? 0;
}

/** Effective level for a skill, blending self-rating and assessment scores */
export function effectiveLevel(
  skillId: SkillId,
  selfSkills: Partial<Record<SkillId, SelfLevel>>,
  attempts: AssessmentAttempt[],
): number {
  const self = selfLevelToScore(selfSkills[skillId]);

  // Collect all assessed questions for this skill from completed attempts
  const completedAttempts = attempts.filter(a => a.completed);
  const questionsForSkill = QUESTIONS.filter(q => q.skillId === skillId);
  const questionIds = new Set(questionsForSkill.map(q => q.id));

  let correct = 0;
  let total = 0;
  for (const attempt of completedAttempts) {
    for (const qId of attempt.questionIds) {
      if (questionIds.has(qId)) {
        total++;
        const answered = attempt.answers[qId];
        const q = questionsForSkill.find(q => q.id === qId);
        if (q && answered === q.correctIndex) correct++;
      }
    }
  }

  if (total >= 2) {
    const assessed = safeDivide(correct, total) * 100;
    return Math.round(0.7 * assessed + 0.3 * self);
  }
  return self;
}

/** All skill levels for the goal career */
export function computeSkillLevels(
  selfSkills: Partial<Record<SkillId, SelfLevel>>,
  attempts: AssessmentAttempt[],
): Record<SkillId, number> {
  const allSkillIds: SkillId[] = [
    'python', 'sql', 'math-stats', 'ml', 'deep-learning', 'data-viz',
    'dsa', 'git', 'html-css', 'javascript', 'react', 'backend-apis',
    'cloud', 'devops', 'linux-networking', 'security', 'ui-ux',
  ];
  return Object.fromEntries(
    allSkillIds.map(id => [id, effectiveLevel(id, selfSkills, attempts)])
  ) as Record<SkillId, number>;
}

/** Severity from gap value */
export function gapSeverity(gap: number): Severity {
  if (gap >= GAP_THRESHOLDS.critical) return 'critical';
  if (gap >= GAP_THRESHOLDS.moderate) return 'moderate';
  if (gap >= GAP_THRESHOLDS.low) return 'low';
  return 'strength';
}

/** Compute gaps for a career */
export function computeGaps(
  career: Career,
  skillLevels: Record<SkillId, number>,
): SkillGap[] {
  return career.requiredSkills.map(rs => {
    const current = clamp(skillLevels[rs.skillId] ?? 0, 0, 100);
    const target = rs.target;
    const gap = target - current;
    return {
      skillId: rs.skillId,
      current,
      target,
      gap,
      severity: gapSeverity(gap),
      weight: rs.weight,
    };
  });
}

/** Readiness % for a career */
export function computeReadiness(career: Career, skillLevels: Record<SkillId, number>): number {
  const totalWeight = career.requiredSkills.reduce((s, rs) => s + rs.weight, 0);
  if (totalWeight === 0) return 0;
  const weighted = career.requiredSkills.reduce((s, rs) => {
    const level = clamp(skillLevels[rs.skillId] ?? 0, 0, 100);
    return s + rs.weight * Math.min(safeDivide(level, rs.target), 1);
  }, 0);
  return clamp(Math.round(safeDivide(weighted, totalWeight) * 100), 0, 100);
}

/** Skills mastered (level >= target) */
export function countMastered(career: Career, skillLevels: Record<SkillId, number>): { mastered: number; total: number } {
  const total = career.requiredSkills.length;
  const mastered = career.requiredSkills.filter(
    rs => (skillLevels[rs.skillId] ?? 0) >= rs.target
  ).length;
  return { mastered, total };
}

/** LevelLabel from a score */
export function levelLabel(score: number): LevelLabel {
  return scoreToLabel(score);
}
