// ============================================================
// CareerPilot AI — Career Match Engine (pure functions)
// ============================================================
import type { Career, SkillId, SelfLevel, AssessmentAttempt } from '../types';
import { MATCH_CLAMP_MIN, MATCH_CLAMP_MAX } from '../data/constants';
import { clamp, safeDivide } from './format';
import { computeSkillLevels } from './skillEngine';

/** Compute career match % given profile data */
export function computeCareerMatch(
  career: Career,
  interests: string[],
  selfSkills: Partial<Record<SkillId, SelfLevel>>,
  attempts: AssessmentAttempt[],
): number {
  const skillLevels = computeSkillLevels(selfSkills, attempts);

  // Interest overlap: fraction of career's interest tags that the user selected
  const interestSet = new Set(interests.map(i => i.toLowerCase()));
  const matchedInterests = career.interestTags.filter(t => interestSet.has(t.toLowerCase())).length;
  const interestOverlap = safeDivide(matchedInterests, career.interestTags.length);

  // Skill fit: weighted sum
  const totalWeight = career.requiredSkills.reduce((s, rs) => s + rs.weight, 0);
  const skillFit = safeDivide(
    career.requiredSkills.reduce((s, rs) => {
      const level = clamp(skillLevels[rs.skillId] ?? 0, 0, 100);
      return s + rs.weight * Math.min(safeDivide(level, rs.target), 1);
    }, 0),
    totalWeight,
  );

  const raw = Math.round(100 * (0.4 * interestOverlap + 0.6 * skillFit));
  return clamp(raw, MATCH_CLAMP_MIN, MATCH_CLAMP_MAX);
}
