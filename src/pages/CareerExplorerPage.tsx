// ============================================================
// CareerPilot AI — CareerExplorerPage (Phase 2 Wired)
// ============================================================
import { useState, useMemo } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import {
  TopMatchHero,
  CareerFilters,
  CareerCard,
  ExploreQuizModal,
  type CareerCategory,
  type CareerDifficulty,
  type CareerSort,
} from '../components/careers';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { EmptyState } from '../components/ui/EmptyState';
import { CAREERS } from '../data/careers';
import { useApp } from '../hooks/useApp';
import { useToast } from '../hooks/useToast';
import { computeCareerMatch } from '../utils/matchEngine';
import type { Career } from '../types';
import { Compass, RotateCcw } from 'lucide-react';

export function CareerExplorerPage() {
  const { state, setGoal, skillLevels } = useApp();
  const { showToast } = useToast();
  const profile = state.profile;
  const currentGoalId = profile.goalCareerId;

  // Filter & Search state
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CareerCategory>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<CareerDifficulty>('All');
  const [sortBy, setSortBy] = useState<CareerSort>('match');

  // Modal states
  const [quizOpen, setQuizOpen] = useState(false);
  const [pendingCareer, setPendingCareer] = useState<Career | null>(null);

  // Compute match % for each career
  const careersWithMatch = useMemo(() => {
    return CAREERS.map(career => {
      const matchPct = computeCareerMatch(
        career,
        profile.interests,
        profile.selfSkills,
        state.attempts
      );
      return { career, matchPct };
    });
  }, [profile.interests, profile.selfSkills, state.attempts]);

  // Top match hero (highest match career)
  const topMatch = useMemo(() => {
    return [...careersWithMatch].sort((a, b) => b.matchPct - a.matchPct)[0];
  }, [careersWithMatch]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<CareerCategory, number> = {
      All: CAREERS.length,
      'AI & Data': 0,
      'Software Engineering': 0,
      'Cloud & Systems': 0,
      Security: 0,
      'Product & Design': 0,
    };
    CAREERS.forEach(c => {
      if (counts[c.category] !== undefined) {
        counts[c.category]++;
      }
    });
    return counts;
  }, []);

  // Filtered & Sorted careers
  const filteredCareers = useMemo(() => {
    const searchLower = search.trim().toLowerCase();

    return careersWithMatch
      .filter(({ career }) => {
        // Search matches title or category
        if (searchLower) {
          const matchTitle = career.title.toLowerCase().includes(searchLower);
          const matchCategory = career.category.toLowerCase().includes(searchLower);
          if (!matchTitle && !matchCategory) return false;
        }
        // Category filter
        if (selectedCategory !== 'All' && career.category !== selectedCategory) {
          return false;
        }
        // Difficulty filter
        if (selectedDifficulty !== 'All' && career.difficulty !== selectedDifficulty) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'match') {
          return b.matchPct - a.matchPct;
        }
        if (sortBy === 'salary') {
          return b.career.salaryLpa[1] - a.career.salaryLpa[1];
        }
        if (sortBy === 'runway') {
          return a.career.runwayMonths - b.career.runwayMonths;
        }
        return 0;
      });
  }, [careersWithMatch, search, selectedCategory, selectedDifficulty, sortBy]);

  const handleConfirmSetGoal = () => {
    if (!pendingCareer) return;
    setGoal(pendingCareer.id, { regenerate: true });
    showToast(`Active goal updated to ${pendingCareer.title}! Learning roadmap regenerated.`, 'success');
    setPendingCareer(null);
  };

  return (
    <div className="flex flex-col gap-8 pb-12">
      <PageHeader
        title="Career Explorer"
        description="Discover high-growth technical domains. Compare live skill match scores, preparation runway, and indicative compensation."
      />

      {/* Confirmation Dialog for Goal Switching */}
      <ConfirmDialog
        open={Boolean(pendingCareer)}
        onClose={() => setPendingCareer(null)}
        onConfirm={handleConfirmSetGoal}
        title="Change Active Career Goal?"
        description={
          <span>
            Switching your target to <strong>{pendingCareer?.title}</strong> will regenerate your learning roadmap and adjust all diagnostic gap calculations.
          </span>
        }
        confirmLabel="Confirm & Regenerate Roadmap"
        variant="primary"
      />

      {/* Explore Interest Quiz Modal */}
      <ExploreQuizModal
        open={quizOpen}
        onClose={() => setQuizOpen(false)}
        onSelectCareer={career => {
          setPendingCareer(career);
        }}
      />

      {/* Top Match Hero */}
      {topMatch && !search && selectedCategory === 'All' && (
        <TopMatchHero
          career={topMatch.career}
          matchPct={topMatch.matchPct}
          isActiveGoal={topMatch.career.id === currentGoalId}
          onSetGoal={career => setPendingCareer(career)}
        />
      )}

      {/* Filter Bar */}
      <CareerFilters
        search={search}
        onSearchChange={setSearch}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categoryCounts={categoryCounts}
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={setSelectedDifficulty}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onOpenQuiz={() => setQuizOpen(true)}
      />

      {/* Career Grid */}
      {filteredCareers.length === 0 ? (
        <EmptyState
          icon={Compass}
          title="No Matching Careers Found"
          description={`No careers matched your search for "${search}". Try adjusting your filters or resetting your search query.`}
          action={
            <button
              onClick={() => {
                setSearch('');
                setSelectedCategory('All');
                setSelectedDifficulty('All');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-positive-text hover:underline"
            >
              <RotateCcw size={14} aria-hidden="true" /> Reset Filters
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCareers.map(({ career, matchPct }) => (
            <CareerCard
              key={career.id}
              career={career}
              matchPct={matchPct}
              isActiveGoal={career.id === currentGoalId}
              skillLevels={skillLevels}
              onSetGoal={c => setPendingCareer(c)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
