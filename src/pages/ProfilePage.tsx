import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, ConfirmDialog } from '../components/ui';
import { ProfileFields, profileSections, validSection } from '../components/ProfileFields';
import { PageHeader } from '../components/layout/PageHeader';
import { useApp } from '../hooks/useApp';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';

export function ProfilePage() {
  const { state, updateProfile, generateRoadmap, resetToSeed, clearAll } = useApp();
  const [draft, setDraft] = useState(state.profile);
  const [dialog,setDialog] = useState<'regenerate'|'reset'|'fresh'|null>(null);
  const { showToast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  function save() {
    if (!profileSections.every((_,i) => validSection(draft,i))) {showToast('Complete the profile fields and check your schedule.', 'error'); return;}
    if (draft.goalCareerId !== state.profile.goalCareerId || draft.weeks !== state.profile.weeks || draft.hoursPerDay !== state.profile.hoursPerDay) setDialog('regenerate');
    else { updateProfile(draft); showToast('Profile saved','success'); }
  }
  return <div className="space-y-5"><PageHeader title="My Profile" description="Edit your background, career goal and study schedule."/>
    {profileSections.map((title,i) => <Card className="space-y-4" key={title}><h2 className="font-serif text-xl">{title}</h2><ProfileFields step={i} profile={draft} onChange={setDraft}/></Card>)}
    <Button onClick={save}>Save changes</Button><Card className="flex flex-wrap gap-3">
    <Button variant="secondary" onClick={toggleTheme}>Switch to {theme === 'dark' ? 'light' : 'dark'} theme</Button>
    <Button variant="secondary" onClick={() => setDialog('reset')}>Reset to Alex demo</Button><Button variant="danger" onClick={() => setDialog('fresh')}>Start fresh</Button></Card>
    <ConfirmDialog open={!!dialog} title={dialog === 'reset' ? 'Reset to Alex demo?' : dialog === 'fresh' ? 'Start fresh?' : 'Regenerate roadmap?'} description={dialog === 'regenerate' ? 'Saving this schedule or goal replaces current task progress.' : 'This replaces all saved profile and learning data.'} onClose={() => setDialog(null)} onConfirm={() => {
      if (dialog === 'regenerate') { updateProfile(draft); generateRoadmap(); showToast('Profile saved and roadmap regenerated','success'); }
      if (dialog === 'reset') { resetToSeed(); showToast('Alex demo restored','success'); navigate('/dashboard'); }
      if (dialog === 'fresh') { clearAll(); showToast('Saved data cleared','success'); navigate('/onboarding',{replace:true}); }
    }} /></div>;
}
