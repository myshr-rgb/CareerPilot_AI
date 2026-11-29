import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../../hooks/useApp';
import { useToast } from '../../hooks/useToast';
import { aiService } from '../../services/ai/aiService';
import { deriveRoadmapProgress } from '../../utils/roadmapEngine';
import { generateId } from '../../utils/format';
import { Button, Card, Chip, ConfirmDialog } from '../ui';

export function MentorChat({ compact = false }: { compact?: boolean }) {
  const { state, goalCareer, gaps, appendChat, clearChat } = useApp();
  const { showToast } = useToast();
  const [params] = useSearchParams();
  const [draft, setDraft] = useState(params.get('prompt') ?? '');
  const [confirm, setConfirm] = useState(false);
  const [share, setShare] = useState(false);
  const [busy, setBusy] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [state.chat, busy]);
  const topGaps = gaps.filter(g => g.gap > 0).slice(0, 5).map(g => ({ skill: g.skillId, gap: g.gap, severity: g.severity }));
  const suggestions = ['What is my next task?', topGaps.length ? 'How can I close my ' + topGaps[0].skill + ' gap?' : 'Which project should I build?', 'How should I prepare for interviews?'];
  async function send(value: string, external = false) {
    const message = value.trim();
    if (busy || !message) return;
    const { roadmap, profile } = state;
    const id = generateId('msg');
    appendChat({ id, text: message, role: 'user', ts: new Date().toISOString() });
    setDraft(''); setBusy(true); setShare(false);
    const result = await aiService.getMentorReply({ message, history: [], context: {
      name: profile.name, careerTitle: goalCareer?.title ?? null, topGaps,
      nextTask: roadmap?.phases.flatMap(p => p.tasks).find(t => !t.done)?.title ?? null,
      progressPct: roadmap ? deriveRoadmapProgress(roadmap).pct : 0,
      hoursPerDay: profile.hoursPerDay, weeksLeft: Math.max(0, profile.weeks - Math.floor((Date.now() - Date.parse(profile.startDate)) / 604800000)),
    } }, external);
    appendChat({ id: generateId('msg'), role: 'mentor', ts: new Date().toISOString(), text: result.data, source: result.source }, id);
    setBusy(false);
  }
  return <Card className="space-y-4"><div className="flex justify-between items-center"><h2 className="font-serif text-xl">{compact ? 'Career mentor' : 'Conversation'}</h2>
    {!!state.chat.length && <Button variant="ghost" onClick={() => setConfirm(true)}>Clear chat</Button>}</div>
    <div ref={log} role="log" className={'overflow-y-auto space-y-3 ' + (compact ? 'max-h-72' : 'max-h-[50vh]')}>
      {!state.chat.length && <p>What would you like to work on? Choose a question or write your own.</p>}
      {state.chat.map(m => <div key={m.id} className={'w-fit max-w-[90%] rounded-lg p-3 whitespace-pre-wrap break-words ' + (m.role === 'user' ? 'ml-auto bg-accent text-accent-fg' : 'bg-surface-3')}>
        {m.text}<div className="mt-1 text-xs">{new Date(m.ts).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})} {m.source && <Chip>{m.source === 'llm' ? 'AI' : 'Smart fallback'}</Chip>}</div>
      </div>)}{busy && <p role="status">Mentor is typing…</p>}</div>
    <div className="flex flex-wrap gap-2">{suggestions.map(s => <button className="text-left rounded-lg border border-border/20 p-2 text-sm" key={s} disabled={busy} onClick={() => void send(s)}>{s}</button>)}</div>
    <textarea aria-label="Message" placeholder="Ask your mentor…" className="w-full rounded-lg bg-surface-inset p-3" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => {
      if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(draft, share); }
    }} />{aiService.status().configured && <label className="block text-sm"><input type="checkbox" checked={share} onChange={e => setShare(e.target.checked)} /> Send the text above to {import.meta.env.VITE_AI_PROVIDER === 'openai' ? 'OpenAI' : 'Google Gemini'} for this reply</label>}
    <Button disabled={!draft.trim() || busy} onClick={() => void send(draft, share)}>Send</Button>
    <ConfirmDialog open={confirm} title="Clear chat?" description="Delete this conversation from both mentor views." onClose={() => setConfirm(false)} onConfirm={() => { clearChat(); showToast('Chat cleared', 'success'); }} />
  </Card>;
}
