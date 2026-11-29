// ============================================================
// CareerPilot AI — ProfilePage (Phase 1 Shell)
// ============================================================
import { useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { useApp } from '../hooks/useApp';
import { useTheme } from '../hooks/useTheme';
import { User, RotateCcw, Trash2, Sun, Moon, Check } from 'lucide-react';

export function ProfilePage() {
  const { state, updateProfile, resetToSeed, clearAll } = useApp();
  const { theme, toggleTheme } = useTheme();
  const profile = state.profile;

  const [name, setName] = useState(profile.name || '');
  const [college, setCollege] = useState(profile.college || '');
  const [branch, setBranch] = useState(profile.branch || '');
  const [saved, setSaved] = useState(false);

  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const handleSave = () => {
    updateProfile({ name, college, branch });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <PageHeader
        title="Student Profile & Settings"
        description="Manage your academic credentials, target career commitments, UI preferences, and demo data state."
      />

      {/* Confirmation Dialogs */}
      <ConfirmDialog
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        onConfirm={resetToSeed}
        title="Reset to Alex Demo Profile?"
        description="This will restore all default data, roadmap progress, and assessment scores for Alex Johnson. Any custom changes will be overwritten."
        confirmLabel="Reset to Demo"
        variant="primary"
      />

      <ConfirmDialog
        open={confirmClearOpen}
        onClose={() => setConfirmClearOpen(false)}
        onConfirm={clearAll}
        title="Start Fresh (Clear All Data)?"
        description="This will permanently delete all stored local data and redirect you to onboarding. This action cannot be undone."
        confirmLabel="Clear All Data"
        variant="danger"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="md:col-span-2 flex flex-col gap-6">
          <div className="flex items-center gap-3 pb-3 border-b border-border/12">
            <div className="h-10 w-10 rounded-full bg-accent text-accent-fg flex items-center justify-center font-bold">
              <User size={20} aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-serif font-semibold text-lg text-text">Academic Information</h2>
              <p className="text-xs text-text-muted">Personal and college background</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-muted">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="h-10 px-3 rounded-lg bg-surface-inset border border-border/12 text-sm text-text focus:outline-none focus:border-positive focus:ring-1 focus:ring-positive"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-muted">College / University</label>
              <input
                type="text"
                value={college}
                onChange={e => setCollege(e.target.value)}
                className="h-10 px-3 rounded-lg bg-surface-inset border border-border/12 text-sm text-text focus:outline-none focus:border-positive focus:ring-1 focus:ring-positive"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-muted">Branch / Degree</label>
              <input
                type="text"
                value={branch}
                onChange={e => setBranch(e.target.value)}
                className="h-10 px-3 rounded-lg bg-surface-inset border border-border/12 text-sm text-text focus:outline-none focus:border-positive focus:ring-1 focus:ring-positive"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-muted">Daily Time Commitment</label>
              <div className="h-10 px-3 rounded-lg bg-surface-2 border border-border/12 text-sm text-text flex items-center">
                {profile.hoursPerDay || 2} hours / day
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              variant="primary"
              onClick={handleSave}
              icon={saved ? <Check size={16} /> : undefined}
            >
              {saved ? 'Saved!' : 'Save Changes'}
            </Button>
          </div>
        </Card>

        {/* Preferences & Reset Operations */}
        <div className="flex flex-col gap-6">
          {/* Appearance */}
          <Card className="flex flex-col gap-4">
            <h3 className="font-serif font-semibold text-text">Appearance</h3>
            <div className="flex items-center justify-between p-3 rounded-lg bg-surface-2 border border-border/12">
              <span className="text-xs text-text font-medium">Theme Mode</span>
              <Button
                variant="secondary"
                size="sm"
                icon={theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                onClick={toggleTheme}
              >
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </Button>
            </div>
          </Card>

          {/* Demo Controls */}
          <Card className="flex flex-col gap-4 border-critical/20">
            <h3 className="font-serif font-semibold text-text">Data Controls</h3>

            <div className="flex flex-col gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                className="w-full justify-start text-xs"
                icon={<RotateCcw size={14} />}
                onClick={() => setConfirmResetOpen(true)}
              >
                Reset to Alex Demo Profile
              </Button>

              <Button
                variant="danger"
                size="sm"
                className="w-full justify-start text-xs"
                icon={<Trash2 size={14} />}
                onClick={() => setConfirmClearOpen(true)}
              >
                Start Fresh (Clear All)
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
