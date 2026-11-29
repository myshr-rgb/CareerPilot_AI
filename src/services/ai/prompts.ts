// ============================================================
// CareerPilot AI — Prompt Builders
// ============================================================
import type { GapPlanRequest } from './types';

export const SYSTEM_MENTOR_PROMPT =
  `You are a supportive, pragmatic technical career mentor for Indian college engineering students. ` +
  `Be concise, actionable, and student-friendly. Use plain text (no markdown formatting like bolding or bullets unless essential), under 150 words. ` +
  `Respond to the student's question. Ask for details when needed.`;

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
