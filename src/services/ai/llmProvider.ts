// ============================================================
// CareerPilot AI — LLM Provider (fetch-based, Gemini & OpenAI compatible)
// ============================================================
import type { AIProvider, MentorRequest, GapPlanRequest, ImprovementPlan } from './types';
import { SYSTEM_MENTOR_PROMPT, buildPlanPrompt } from './prompts';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isImprovementPlan(value: unknown): value is ImprovementPlan {
  return isRecord(value) && typeof value.summary === 'string'
    && typeof value.weeklyRhythm === 'string' && typeof value.motivation === 'string'
    && Array.isArray(value.priorities) && value.priorities.every((item: unknown) =>
      isRecord(item) && typeof item.skill === 'string' && typeof item.severity === 'string'
      && ['critical', 'moderate', 'low', 'strength'].includes(item.severity)
      && Array.isArray(item.actions) && item.actions.every((action: unknown) => typeof action === 'string')
      && typeof item.weeklyHours === 'number' && Number.isFinite(item.weeklyHours) && item.weeklyHours >= 0
    );
}

interface LLMConfig {
  provider: 'gemini' | 'openai';
  apiKey: string;
  model: string;
}

export class LLMProvider implements AIProvider {
  private config: LLMConfig;

  constructor(config: LLMConfig) {
    this.config = config;
  }

  public async mentor({ message: question }: Pick<MentorRequest, 'message'>): Promise<string> {
    if (this.config.provider === 'gemini') return this.callGemini(SYSTEM_MENTOR_PROMPT + '\n' + question);
    return this.callOpenAI(SYSTEM_MENTOR_PROMPT, question);
  }

  public async plan(req: GapPlanRequest): Promise<ImprovementPlan> {
    const prompt = buildPlanPrompt(req);
    let raw = '';

    if (this.config.provider === 'gemini') {
      raw = await this.callGemini(prompt, true);
    } else {
      raw = await this.callOpenAI(
        'You are an AI career planner. You always return strictly valid JSON matching the requested schema with no surrounding text or formatting.',
        prompt,
        true
      );
    }

    // Clean backticks if any
    const cleaned = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
    const parsed: unknown = JSON.parse(cleaned);

    if (!isImprovementPlan(parsed)) {
      throw new Error('Malformed improvement plan schema');
    }
    return parsed;
  }

private async callGemini(prompt: string, jsonMode = false): Promise<string> {
    const model = this.config.model || 'gemini-3.8-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    const body: Record<string, unknown> = {
      contents: [{ parts: [{ text: prompt }] }],
    };
    if (jsonMode) {
      body['generationConfig'] = { responseMimeType: 'application/json' };
    }

    const res = await fetch(url, {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': this.config.apiKey.trim(),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      throw new Error(`Gemini API returned ${res.status}`);
    }
    const json = await res.json();
    const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text || typeof text !== 'string') {
      throw new Error('Empty reply from Gemini API');
    }
    return text.trim();
  }

  private async callOpenAI(system: string, user: string, jsonMode = false): Promise<string> {
    const model = 'openai/gpt-oss-20b';
    const url = 'https://api.groq.com/openai/v1/chat/completions';

    const body: Record<string, unknown> = {
      model,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    };
    if (jsonMode) {
      body['response_format'] = { type: 'json_object' };
    }

    const res = await fetch(url, {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.config.apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      throw new Error(`OpenAI API returned ${res.status}`);
    }
    const json = await res.json();
    const text = json?.choices?.[0]?.message?.content;
    if (!text || typeof text !== 'string') {
      throw new Error('Empty reply from OpenAI API');
    }
    return text.trim();
  }
}
