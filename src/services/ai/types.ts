// ============================================================
// CareerPilot AI — AI Service Types
// ============================================================
import type { ChatMessage, SkillGap, Severity } from '../../types';

export type AISource = 'llm' | 'fallback';

export interface AIResult<T> {
  ok: true;
  data: T;
  source: AISource;
}

export interface MentorContext {
  name: string;
  careerTitle: string | null;
  progressPct: number;
  topGaps: { skill: string; severity: Severity; gap: number }[];
  nextTask: string | null;
  hoursPerDay: number;
  weeksLeft: number;
}

export interface MentorRequest {
  message: string;
  history: ChatMessage[];
  context: MentorContext;
}

export interface PlanPriority {
  skill: string;
  severity: Severity;
  actions: string[];
  weeklyHours: number;
}

export interface ImprovementPlan {
  summary: string;
  priorities: PlanPriority[];
  weeklyRhythm: string;
  motivation: string;
}

export interface GapPlanRequest {
  careerTitle: string;
  gaps: SkillGap[];
  hoursPerDay: number;
  weeks: number;
}

export interface AIProvider {
  mentor(req: MentorRequest): Promise<string>;
  plan(req: GapPlanRequest): Promise<ImprovementPlan>;
}

export interface AIService {
  getMentorReply(req: MentorRequest): Promise<AIResult<string>>;
  generateImprovementPlan(req: GapPlanRequest): Promise<AIResult<ImprovementPlan>>;
  status(): { configured: boolean; lastSource: AISource | null };
}
