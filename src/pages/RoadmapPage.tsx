import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import { Button, Card, Chip, ConfirmDialog, ProgressBar } from '../components/ui';
import { MentorChat } from '../components/mentor/MentorChat';
import { RecentBadges } from '../components/dashboard/RecentBadges';
import { useApp } from '../hooks/useApp';
import { useToast } from '../hooks/useToast';
import { PROJECT_MAP } from '../data/projects';
import { deriveRoadmapProgress, projectedCompletion } from '../utils/roadmapEngine';

export function RoadmapPage() {
  const { state, goalCareer, gaps, toggleTask, generateRoadmap } = useApp();
  const { showToast } = useToast();
  const [confirm, setConfirm] = useState(false);
  const { roadmap, profile } = state;
  if (!roadmap) return <Card><h1>Learning roadmap</h1><p>Choose a career to build your plan.</p><Link to="/careers">Explore careers</Link></Card>;
  const progress = deriveRoadmapProgress(roadmap);
  return <div className="space-y-6">
    <PageHeader title="AI Learning Roadmap" description={goalCareer?.title} actions={<Button variant="secondary" onClick={() => setConfirm(true)}>Regenerate plan</Button>} />
    <Card className="space-y-3"><h2>Roadmap completion</h2><ProgressBar value={progress.pct} showLabel />
      <p>{progress.doneTasks} / {progress.totalTasks} tasks · {progress.milestonesDone} / {roadmap.phases.length} milestones</p>
      <p>Projected completion · {projectedCompletion(roadmap, profile.startDate, profile.weeks, profile.hoursPerDay).toLocaleDateString()}</p>
    </Card>
    <div className="grid gap-6 xl:grid-cols-[3fr_2fr]"><section className="space-y-4">{roadmap.phases.map((phase, i) =>
      <Card key={phase.id}><details open={progress.phaseStatuses[i] === 'active'}>
        <summary className="cursor-pointer py-2 font-serif text-xl">{phase.title} <Chip>{progress.phaseStatuses[i]}</Chip></summary>
        <p className="my-3 text-sm text-text-muted">Weeks {phase.weekStart}–{phase.weekEnd} · {phase.summary}</p>
        {phase.tasks.map(task => <div key={task.id} id={task.id} className="py-3 border-t border-border/12">
          <label className="flex items-center gap-3"><input type="checkbox" checked={task.done} onChange={() => {
            toggleTask(phase.id, task.id);
            if (!task.done && phase.tasks.every(t => t.done || t.id === task.id)) showToast(phase.title + ' milestone complete', 'success');
          }} />{task.title}</label>
          <div className="ml-6 text-sm text-text-muted">{task.estMinutes} min · <a className="underline" href={task.resourceUrl === 'https://github.com' && phase.capstoneProjectId ? '/projects?project=' + phase.capstoneProjectId : task.resourceUrl}>{task.resourceTitle}</a></div>
        </div>)}
      </details>{phase.capstoneProjectId && <Link className="underline" to={'/projects?project=' + phase.capstoneProjectId}>Capstone · {PROJECT_MAP[phase.capstoneProjectId]?.title}</Link>}</Card>)}</section>
      <aside className="space-y-4 min-w-0"><MentorChat compact /><Card><h2>Skill benchmarks</h2>{gaps.map(g => <div key={g.skillId} className="mt-3">{g.skillId} · {g.current} / {g.target}<ProgressBar value={g.current} /></div>)}</Card>
      <RecentBadges unlockedBadges={state.settings.unlockedBadges} /></aside></div>
    <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} title="Regenerate roadmap?" description="This replaces your task checklist and its progress." onConfirm={() => { generateRoadmap(); showToast('Roadmap regenerated', 'success'); }} />
  </div>;
}
