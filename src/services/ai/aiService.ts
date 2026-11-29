// ============================================================
// CareerPilot AI — Public AI Service Boundary
// UI code ONLY imports from here. Never throws to the UI.
// ============================================================
import type {
  AIService,
  AISource,
  AIResult,
  MentorRequest,
  GapPlanRequest,
  ImprovementPlan,
} from './types';
import { LLMProvider } from './llmProvider';
import { FallbackProvider } from './fallbackProvider';

class AIServiceImpl implements AIService {
  private fallbackProvider: FallbackProvider;
  private llmProvider: LLMProvider | null = null;
  private lastSource: AISource | null = null;
  private isConfigured = false;

  constructor() {
    this.fallbackProvider = new FallbackProvider();

    const provider = import.meta.env.VITE_AI_PROVIDER;
    const apiKey = import.meta.env.VITE_AI_API_KEY;
    const model = import.meta.env.VITE_AI_MODEL || (provider === 'openai' ? 'gpt-4o-mini' : 'gemini-1.5-flash');

    if ((provider === 'gemini' || provider === 'openai') && apiKey && apiKey.trim() !== '') {
      this.llmProvider = new LLMProvider({ provider, apiKey, model });
      this.isConfigured = true;
    }
  }

  private listeners = new Set<() => void>();
  public subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };
  private report(source: AISource): void {
    this.lastSource = source;
    this.listeners.forEach(listener => listener());
  }

  public status(): { configured: boolean; lastSource: AISource | null } {
    return {
      configured: this.isConfigured,
      lastSource: this.lastSource,
    };
  }

  public async getMentorReply(req: MentorRequest, shareQuestion = false): Promise<AIResult<string>> {
    if (shareQuestion && this.llmProvider) {
      try {
        const text = await this.llmProvider.mentor({ message: req.message });
        if (text && text.trim().length > 0) {
          this.report('llm');
          return { ok: true, data: text, source: 'llm' };
        }
      } catch {
        // Continue with the local provider.
      }
    }

    // Deterministic fallback with UX consistency delay (500ms)
    await this.delay(500);
    const data = await this.fallbackProvider.mentor(req);
    this.report('fallback');
    return { ok: true, data, source: 'fallback' };
  }

  public async generateImprovementPlan(req: GapPlanRequest): Promise<AIResult<ImprovementPlan>> {
    if (this.llmProvider) {
      try {
        const plan = await this.llmProvider.plan(req);
        if (plan && Array.isArray(plan.priorities) && plan.priorities.length > 0) {
          this.report('llm');
          return { ok: true, data: plan, source: 'llm' };
        }
      } catch {
        // Continue with the local provider.
      }
    }

    // Fallback with UX consistency delay (600ms)
    await this.delay(600);
    const data = await this.fallbackProvider.plan(req);
    this.report('fallback');
    return { ok: true, data, source: 'fallback' };
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const aiService = new AIServiceImpl();
export * from './types';
