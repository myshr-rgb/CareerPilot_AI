import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import { Card, Button } from '../components/ui';
import { INTERVIEW_BY_CAREER } from '../data/interviewQuestions';
import { useApp } from '../hooks/useApp';

const items = {resume:'Update your resume', linkedin:'Update your LinkedIn profile', github:'Document your GitHub projects', portfolio:'Publish your portfolio', projects:'Complete three projects', mock:'Practice a mock interview'};
const tabs = ['Readiness checklist','Interview questions','Resume tips'];
export function PreparationPage() {
  const { state, goalCareer, toggleChecklist } = useApp();
  const [tab,setTab] = useState(tabs[0]);
  const questions = goalCareer ? INTERVIEW_BY_CAREER[goalCareer.id] ?? [] : [];
  return <div className="space-y-5"><PageHeader title="Career Preparation" description={goalCareer?.title} />
    <div className="flex flex-wrap gap-2">{tabs.map(t => <Button key={t} aria-pressed={tab === t} variant={tab === t ? 'primary' : 'secondary'} onClick={() => setTab(t)}>{t}</Button>)}</div>
    <Card className="space-y-3"><h2 className="font-serif text-xl">{tab}</h2>
    {tab === tabs[0] && Object.entries(items).map(([key,title]) => <label key={key} className="flex items-center gap-3 p-2"><input type="checkbox" checked={!!state.settings.prepChecklist[key]} onChange={() => toggleChecklist(key)} />{title}</label>)}
    {tab === tabs[1] && (questions.length ? questions.map(q => <details key={q.id} className="rounded-lg bg-surface-2 p-3"><summary className="cursor-pointer">{q.question}</summary><p className="mt-3">{q.answer}</p></details>) : <p>Choose a career goal to view interview questions.</p>)}
    {tab === tabs[2] && <ul className="list-disc pl-5 space-y-2"><li>Lead with a project relevant to {goalCareer?.title ?? 'your target role'}.</li><li>Describe your contribution, the tools you used, and one measurable outcome.</li><li>Link to a working demo or repository so the reader can explore your work.</li></ul>}</Card>
    <Link className="underline" to={'/mentor?prompt=' + encodeURIComponent('Conduct a mock interview for a ' + (goalCareer?.title ?? 'technical') + ' role. Ask me one question at a time.')}>Start mock interview</Link></div>;
}
