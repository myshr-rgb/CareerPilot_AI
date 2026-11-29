import { useState } from 'react';
import { CAREERS } from '../data/careers';
import { SKILLS } from '../data/skills';
import type { UserProfile, SelfLevel } from '../types';
import { ExploreQuizModal } from './careers/ExploreQuizModal';
import { Button } from './ui';

export const profileSections = ['Academic background', 'Interests and skills', 'Career goal', 'Study schedule'];
export function validSection(p: UserProfile, step: number): boolean {
  return [!!(p.name.trim() && p.college.trim() && p.branch.trim() && p.year >= 1 && p.year <= 4),
    p.interests.some(i => i.trim()), CAREERS.some(c => c.id === p.goalCareerId),
    Number.isInteger(p.hoursPerDay) && p.hoursPerDay >= 1 && p.hoursPerDay <= 6 && Number.isInteger(p.weeks) && p.weeks >= 4 && p.weeks <= 24][step];
}
interface Props { profile: UserProfile; step: number; onChange: (profile: UserProfile) => void }
export function ProfileFields({ profile, step, onChange }: Props) {
  const [quiz, setQuiz] = useState(false);
  const patch = (values: Partial<UserProfile>) => onChange({ ...profile, ...values });
  const field = 'block w-full rounded-lg border border-border/20 bg-surface-inset px-3 py-2 my-1';
  if (step === 0) return <div className="grid gap-3 sm:grid-cols-2">
    {(['name','college','branch'] as const).map(key => <label key={key}>{({name:'Full name',college:'College',branch:'Branch'})[key]}
      <input className={field} required value={profile[key]} onChange={e => patch({[key]: e.target.value})} /></label>)}
    <label>Year of study<select className={field} value={profile.year} onChange={e => patch({year: Number(e.target.value)})}>{[1,2,3,4].map(n => <option key={n}>{n}</option>)}</select></label></div>;
  if (step === 1) return <div className="space-y-4"><label>Interests (comma-separated)<input className={field} required value={profile.interests.join(',')} onChange={e => patch({interests:e.target.value.split(',')})} /></label>
    <details open><summary>Current skills · choose levels for skills you have studied</summary><div className="grid gap-2 sm:grid-cols-2 mt-3">{SKILLS.map(skill => <label key={skill.id}>{skill.name}
      <select className={field} value={profile.selfSkills[skill.id] ?? ''} onChange={e => {
        const skills = {...profile.selfSkills};
        if (e.target.value) skills[skill.id] = e.target.value as SelfLevel; else delete skills[skill.id];
        patch({selfSkills: skills});
      }}><option value="">New to this</option>{['beginner','intermediate','advanced'].map(level => <option key={level}>{level}</option>)}</select></label>)}</div></details></div>;
  if (step === 2) return <div className="space-y-3"><label>Career goal<select className={field} value={profile.goalCareerId ?? ''} onChange={e => patch({goalCareerId:CAREERS.find(c => c.id === e.target.value)?.id ?? null})}>
    <option value="">Choose a career</option>{CAREERS.map(c => <option value={c.id} key={c.id}>{c.title}</option>)}</select></label>
    <Button type="button" variant="secondary" onClick={() => setQuiz(true)}>Unsure / Explore</Button>
    {quiz && <ExploreQuizModal open onClose={() => setQuiz(false)} onSelectCareer={c => patch({goalCareerId:c.id})} />}</div>;
  return <div className="grid sm:grid-cols-2 gap-4">{(['hoursPerDay','weeks'] as const).map(key => <label key={key}>{key === 'weeks' ? 'Timeline in weeks (4–24)' : 'Hours per day (1–6)'}
    <input className={field} type="number" required min={key === 'weeks' ? 4 : 1} max={key === 'weeks' ? 24 : 6} value={profile[key] || ''} onChange={e => patch({[key]:Number(e.target.value)})} /></label>)}</div>;
}
