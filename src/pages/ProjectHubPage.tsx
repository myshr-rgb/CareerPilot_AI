import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import { Card, Button, Chip, ProgressBar } from '../components/ui';
import { PROJECTS } from '../data/projects';
import { useApp } from '../hooks/useApp';
import { useToast } from '../hooks/useToast';

export function ProjectHubPage() {
  const { state, goalCareer, gaps, startProject, toggleMilestone, completeProject } = useApp();
  const { showToast } = useToast();
  const [params] = useSearchParams();
  const [expanded, setExpanded] = useState(params.get('project'));
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('');
  const [urls,setUrls] = useState<Record<string,string>>({});
  const projects = PROJECTS.filter(p => goalCareer && p.careerIds.includes(goalCareer.id));
  const matching = projects.filter(p => (!category || p.tags.includes(category)) && (p.title+' '+p.tags.join(' ')).toLowerCase().includes(query.toLowerCase()));
  const records = state.projects.filter(r => projects.some(p => p.id === r.projectId));
  const done = records.filter(p => p.status === 'completed').length;
  return <div className="space-y-5"><PageHeader title="Project Hub" description={goalCareer?.title}/>
    <Card>{done} / {projects.length} completed · {records.filter(r => r.status === 'in-progress').length} in progress · {Math.round(done * 100 / Math.max(1,projects.length))}% portfolio readiness</Card>
    {!records.length && <p>No projects started. Pick a project below to begin your portfolio.</p>}
    <div className="flex flex-wrap gap-3"><input aria-label="Search projects" placeholder="Search projects" className="bg-surface-inset p-3 rounded-lg" value={query} onChange={e => setQuery(e.target.value)} />
    <select aria-label="Project category" className="bg-surface-inset p-3 rounded-lg" value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{[...new Set(projects.flatMap(p => p.tags))].sort().map(t => <option key={t}>{t}</option>)}</select></div>
    {!matching.length && <p>No matching projects.</p>}
    <div className="grid md:grid-cols-2 gap-4 items-start">{matching.map(p => {
      const record = records.find(r => r.projectId === p.id);
      const status = record?.status ?? 'not-started';
      const milestones = record?.doneMilestones ?? [];
      const gap = gaps.find(g => g.gap > 0 && p.skillIds.includes(g.skillId));
      return <Card key={p.id} className="space-y-3"><Chip>{status.replace(/-/g, ' ')}</Chip><h2 className="font-serif text-xl">{p.title}</h2><p>{p.summary}</p>
        <p className="text-sm text-text-muted">{p.difficulty} · {p.estHours} hours</p>{gap && <p>Recommended gap closure · {gap.skillId}</p>}
        <Button variant="secondary" onClick={() => {if(status === 'not-started') startProject(p.id); setExpanded(expanded === p.id && record ? null : p.id);}}>
          {status === 'not-started' ? 'Start project' : expanded === p.id ? 'Hide milestones' : 'View milestones'}</Button>
        {expanded === p.id && <div className="space-y-3"><ProgressBar value={Math.round(100 * milestones.length / Math.max(1,p.milestones.length))} showLabel />
          {p.milestones.map((m,i) => <label className="flex items-center gap-2" key={m}><input type="checkbox" checked={milestones.includes(i)} disabled={status !== 'in-progress'} onChange={() => toggleMilestone(p.id,i)}/>{m}</label>)}
          {status === 'in-progress' && <form className="space-y-2" onSubmit={e => {e.preventDefault(); completeProject(p.id,urls[p.id]?.trim()); showToast('Project completed','success');}}>
          <label>Repository URL (optional)<input type="url" pattern="https?://.+" className="block w-full bg-surface-inset p-2 rounded-lg" value={urls[p.id] ?? ''} onChange={e => setUrls({...urls,[p.id]:e.target.value})}/></label>
          <Button type="submit" disabled={milestones.length !== p.milestones.length}>Mark complete</Button></form>}
          {record?.repoUrl && /^https?:\/\//i.test(record.repoUrl) && <a href={record.repoUrl} className="underline">View repository</a>}</div>}
      </Card>;
    })}</div></div>;
}
