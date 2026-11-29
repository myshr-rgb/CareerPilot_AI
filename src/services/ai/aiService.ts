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

  public status(): { configured: boolean; lastSource: AISource | null } {
    return {
      configured: this.isConfigured,
      lastSource: this.lastSource,
    };
  }

  public async getMentorReply(req: MentorRequest): Promise<AIResult<string>> {
    if (this.llmProvider) {
      try {
        const text = await this.timeout(this.llmProvider.mentor(req), 8000);
        if (text && text.trim().length > 0) {
          this.lastSource = 'llm';
          return { ok: true, data: text, source: 'llm' };
        }
      } catch (err) {
        console.error('[aiService] LLM mentor call failed, falling back:', err);
      }
    }

    // Deterministic fallback with UX consistency delay (500ms)
    await this.delay(500);
    const data = await this.fallbackProvider.mentor(req);
    this.lastSource = 'fallback';
    return { ok: true, data, source: 'fallback' };
  }

  public async generateImprovementPlan(req: GapPlanRequest): Promise<AIResult<ImprovementPlan>> {
    if (this.llmProvider) {
      try {
        const plan = await this.timeout(this.llmProvider.plan(req), 8000);
        if (plan && Array.isArray(plan.priorities) && plan.priorities.length > 0) {
          this.lastSource = 'llm';
          return { ok: true, data: plan, source: 'llm' };
        }
      } catch (err) {
        console.error('[aiService] LLM plan call failed, falling back:', err);
      }
    }

    // Fallback with UX consistency delay (600ms)
    await this.delay(600);
    const data = await this.fallbackProvider.plan(req);
    this.lastSource = 'fallback';
    return { ok: true, data, source: 'fallback' };
  }

  private timeout<T>(promise: Promise<T>, ms: number): Promise<T> {
    return Promise.race([
      promise,
      new Promise<T>((_, reject) => setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms)),
    ]);
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const aiService = new AIServiceImpl();
export * from './types';
