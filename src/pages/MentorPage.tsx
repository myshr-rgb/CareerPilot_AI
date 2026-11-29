// ============================================================
// CareerPilot AI — MentorPage (Phase 1 Shell)
// ============================================================
import { useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../hooks/useApp';
import { Bot, Send, Trash2 } from 'lucide-react';

const SUGGESTIONS = [
  'What should I focus on this week based on my skill gaps?',
  'Explain gradient descent and how to implement it in PyTorch.',
  'Can you suggest a portfolio project to close my Machine Learning gap?',
  'How do I prepare for a behavioral interview for an AI engineer role?',
];

export function MentorPage() {
  const { state, appendChat, clearChat } = useApp();
  const [input, setInput] = useState('');
  const chat = state.chat;

  const handleSend = () => {
    if (!input.trim()) return;
    appendChat({
      id: `msg-${Date.now()}`,
      role: 'user',
      text: input.trim(),
      ts: new Date().toISOString(),
    });
    const sentText = input.trim();
    setInput('');

    // Instant helpful fallback response for Phase 1
    setTimeout(() => {
      appendChat({
        id: `msg-${Date.now()}-reply`,
        role: 'mentor',
        text: `Thanks for asking about "${sentText}". In Phase 2 & 3, the full AI Mentor service connects directly to your chosen LLM provider with intelligent contextual fallback. For now, continue checking off tasks in your AI Learning Roadmap!`,
        ts: new Date().toISOString(),
        source: 'fallback',
      });
    }, 400);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <PageHeader
        title="AI Career Mentor"
        description="Your 24/7 personal technical career advisor. Ask questions about your roadmap, interview preparation, or tricky engineering concepts."
        actions={
          <Button variant="ghost" size="sm" icon={<Trash2 size={14} />} onClick={clearChat}>
            Clear History
          </Button>
        }
      />

      {/* Suggested Questions */}
      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS.map(s => (
          <button
            key={s}
            onClick={() => setInput(s)}
            className="text-xs px-3 py-1.5 rounded-full bg-surface-2 hover:bg-surface-3 border border-border/12 text-text-muted hover:text-text transition-colors text-left"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Chat Messages Card */}
      <Card className="flex flex-col h-[520px] p-0 overflow-hidden">
        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-4">
          {chat.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 gap-3 text-text-muted">
              <div className="h-12 w-12 rounded-full bg-surface-3 flex items-center justify-center text-positive-text">
                <Bot size={24} aria-hidden="true" />
              </div>
              <p className="font-serif font-semibold text-text">How can I support your career journey today?</p>
              <p className="text-xs max-w-xs">Ask anything regarding your roadmap, required competencies, or project guidance.</p>
            </div>
          ) : (
            chat.map(msg => {
              const isUser = msg.role === 'user';

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[80%] ${isUser ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                >
                  <div
                    className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      isUser
                        ? 'bg-accent text-accent-fg rounded-tr-none shadow-soft'
                        : 'bg-surface-3 border border-border/12 text-text rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <div className="flex items-center gap-2 mt-1 px-1 text-[10px] text-text-faint">
                    <span>{new Date(msg.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {!isUser && msg.source && (
                      <span className="px-1.5 py-0.5 rounded bg-surface-2 uppercase font-semibold">
                        {msg.source}
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-border/12 bg-surface-2 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Ask your career mentor anything..."
            className="flex-1 h-10 px-4 rounded-lg bg-surface-inset border border-border/12 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-positive focus:ring-1 focus:ring-positive"
          />
          <Button
            variant="primary"
            icon={<Send size={16} />}
            disabled={!input.trim()}
            onClick={handleSend}
            aria-label="Send message"
          >
            Send
          </Button>
        </div>
      </Card>
    </div>
  );
}
