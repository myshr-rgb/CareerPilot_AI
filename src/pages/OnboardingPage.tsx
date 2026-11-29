// ============================================================
// CareerPilot AI — OnboardingPage (Phase 1 Shell)
// ============================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../hooks/useApp';
import { resetToSeed } from '../data/seed';
import { Sparkles, ArrowRight, UserCheck } from 'lucide-react';

export function OnboardingPage() {
  const navigate = useNavigate();
  const { completeOnboarding } = useApp();

  const [name, setName] = useState('Alex Johnson');
  const [college, setCollege] = useState('VIT University');
  const [branch, setBranch] = useState('B.Tech CSE');
  const [year, setYear] = useState(2);

  const handleUseDemo = () => {
    resetToSeed();
    window.location.href = '/dashboard';
  };

  const handleComplete = () => {
    completeOnboarding({
      name,
      college,
      year,
      branch,
      interests: ['AI', 'Machine Learning', 'Data Science'],
      selfSkills: { python: 'intermediate', sql: 'beginner' },
      goalCareerId: 'ai-ml-engineer',
      hoursPerDay: 2,
      weeks: 12,
      startDate: new Date().toISOString().slice(0, 10),
      onboarded: true,
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col justify-center items-center p-4 sm:p-6">
      {/* Background glow ambient */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/15 blur-3xl rounded-full pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-xl flex flex-col gap-6">
        {/* Brand Banner */}
        <div className="text-center flex flex-col items-center gap-2">
          <div className="h-12 w-12 rounded-2xl bg-accent text-accent-fg flex items-center justify-center shadow-soft">
            <Sparkles size={24} className="text-positive-text" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-text">
            Welcome to CareerPilot AI
          </h1>
          <p className="text-sm text-text-muted max-w-sm">
            Your personalised AI career development platform for engineering students.
          </p>
        </div>

        {/* Shortcut Banner: Alex Demo */}
        <div className="p-4 rounded-xl bg-surface-2 border border-border/12 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-text">Judge / Evaluation Fast-Track</span>
            <span className="text-[11px] text-text-muted">Load pre-configured student profile with populated roadmap & scores.</span>
          </div>
          <Button
            variant="primary"
            size="sm"
            icon={<UserCheck size={14} />}
            onClick={handleUseDemo}
          >
            Use Alex Demo
          </Button>
        </div>

        {/* Step 1 Shell Form */}
        <Card className="flex flex-col gap-5">
          <div className="flex flex-col gap-1 pb-3 border-b border-border/12">
            <span className="text-xs uppercase font-semibold text-positive-text">Step 1 of 4 • Profile Setup</span>
            <h2 className="font-serif text-lg font-semibold text-text">Tell us about your background</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-text-muted">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Alex Johnson"
                className="h-10 px-3 rounded-lg bg-surface-inset border border-border/12 text-sm text-text focus:outline-none focus:border-positive focus:ring-1 focus:ring-positive"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-muted">College / University</label>
              <input
                type="text"
                value={college}
                onChange={e => setCollege(e.target.value)}
                placeholder="College Name"
                className="h-10 px-3 rounded-lg bg-surface-inset border border-border/12 text-sm text-text focus:outline-none focus:border-positive focus:ring-1 focus:ring-positive"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-muted">Degree / Branch</label>
              <input
                type="text"
                value={branch}
                onChange={e => setBranch(e.target.value)}
                placeholder="B.Tech Computer Science"
                className="h-10 px-3 rounded-lg bg-surface-inset border border-border/12 text-sm text-text focus:outline-none focus:border-positive focus:ring-1 focus:ring-positive"
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-text-muted">Year of Study</label>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map(y => (
                  <button
                    key={y}
                    type="button"
                    onClick={() => setYear(y)}
                    className={`h-10 rounded-lg text-sm font-semibold border transition-colors ${
                      year === y
                        ? 'bg-accent text-accent-fg border-accent'
                        : 'bg-surface-inset text-text-muted border-border/12 hover:bg-surface-3'
                    }`}
                  >
                    Year {y}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border/12">
            <span className="text-xs text-text-muted">Takes ~2 minutes to personalize</span>
            <Button
              variant="primary"
              icon={<ArrowRight size={16} />}
              onClick={handleComplete}
            >
              Finish & Go to Dashboard
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
