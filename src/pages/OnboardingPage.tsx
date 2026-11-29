import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/ui';
import { ProfileFields, profileSections, validSection } from '../components/ProfileFields';
import { useApp } from '../hooks/useApp';
import { useToast } from '../hooks/useToast';
import type { UserProfile } from '../types';
import { todayStr } from '../utils/format';

export function OnboardingPage() {
  const { completeOnboarding, resetToSeed } = useApp();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [step, setStep] = useState(0);
  const [building, setBuilding] = useState(false);
  const [error, setError] = useState('');
  const [profile, setProfile] = useState<UserProfile>({name:'',college:'',branch:'', year:1, interests:[], selfSkills:{}, goalCareerId:null, hoursPerDay:2, weeks:12, startDate:todayStr(), onboarded:false});
  async function next() {
    if (!validSection(profile, step)) { setError(['Enter your name, college and branch.', 'Add at least one interest.', 'Choose a career goal.', 'Enter whole numbers within the ranges shown.'][step]); return; }
    setError('');
    if (step < 3) { setStep(step + 1); return; }
    setBuilding(true);
    await new Promise(resolve => setTimeout(resolve, 250));
    completeOnboarding({...profile, interests:profile.interests.map(i => i.trim()).filter(Boolean)});
    showToast('Your roadmap is ready', 'success'); navigate('/dashboard', {replace:true});
  }
  return <main className="min-h-screen bg-bg text-text p-5"><div className="max-w-2xl mx-auto py-10 space-y-6">
    <h1 className="font-serif text-3xl">Welcome to CareerPilot AI</h1>
    <Card className="space-y-5"><span>Step {step + 1} of 4</span><h2 className="font-serif text-2xl">{profileSections[step]}</h2>
    <ProfileFields step={step} profile={profile} onChange={setProfile} />{error && <p role="alert">{error}</p>}
    <div className="flex flex-wrap gap-3">{step === 0 ? <Button variant="secondary" onClick={() => { resetToSeed(); showToast('Alex demo restored','success'); navigate('/dashboard',{replace:true}); }}>Use Alex demo profile</Button> :
    <Button variant="secondary" disabled={building} onClick={() => {setStep(step - 1); setError('');}}>Back</Button>}
    <Button disabled={building} onClick={() => void next()}>{building ? 'Building your plan…' : step === 3 ? 'Build my roadmap' : 'Next'}</Button></div></Card></div></main>;
}
