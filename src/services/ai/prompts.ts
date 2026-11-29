// ============================================================
// CareerPilot AI — Prompt Builders
// ============================================================
import type { MentorRequest, GapPlanRequest } from './types';

export const SYSTEM_MENTOR_PROMPT =
  `You are a supportive, pragmatic technical career mentor for Indian college engineering students. ` +
  `Be concise, actionable, and student-friendly. Use plain text (no markdown formatting like bolding or bullets unless essential), under 150 words. ` +
  `Base your answer strictly on the student's current profile, learning sprint, and gaps provided in context.`;

export function buildMentorPrompt(req: MentorRequest): string {
  const { message, context, history } = req;
  const recentHistory = history.slice(-6).map(m => `${m.role.toUpperCase()}: ${m.text}`).join('\n');

  return `Student Context:
- Name: ${context.name}
- Target Career: ${context.careerTitle || 'Engineering role'}
- Roadmap Progress: ${context.progressPct}%
- Daily Commitment: ${context.hoursPerDay} hrs/day (${context.weeksLeft} weeks left)
- Next Task: ${context.nextTask || 'None pending'}
- Top Skill Gaps: ${context.topGaps.map(g => `${g.skill} (${g.severity}, gap: ${g.gap}pts)`).join(', ')}

Recent Conversation:
${recentHistory || 'No previous history.'}

Student Question:
${message}

Provide a direct, practical response:`;
}

export const PLAN_SCHEMA_INSTRUCTION =
  `Return valid JSON ONLY matching this TypeScript schema:
{
  "summary": "string",
  "priorities": [
    {
      "skill": "string",
      "severity": "critical" | "moderate" | "low" | "strength",
      "actions": ["string", "string"],
      "weeklyHours": number
    }
  ],
  "weeklyRhythm": "string",
  "motivation": "string"
}`;

export function buildPlanPrompt(req: GapPlanRequest): string {
  return `Create a structured ${req.weeks}-week skill improvement plan for a student targeting "${req.careerTitle}".
Daily study capacity: ${req.hoursPerDay} hours/day.

Identified Skill Gaps:
${req.gaps.map(g => `- ${g.skillId}: Current ${g.current}%, Target ${g.target}% (Severity: ${g.severity}, Weight: ${g.weight})`).join('\n')}

${PLAN_SCHEMA_INSTRUCTION}
Do NOT include markdown backticks or explanations outside JSON.`;
}
