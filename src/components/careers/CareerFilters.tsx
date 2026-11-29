// ============================================================
// CareerPilot AI — CareerFilters component
// ============================================================
import { Search, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export type CareerCategory = 'All' | 'AI & Data' | 'Software Engineering' | 'Cloud & Systems' | 'Security' | 'Product & Design';
export type CareerDifficulty = 'All' | 'Moderate' | 'High';
export type CareerSort = 'match' | 'salary' | 'runway';

interface CareerFiltersProps {
  search: string;
  onSearchChange: (val: string) => void;
  selectedCategory: CareerCategory;
  onCategoryChange: (cat: CareerCategory) => void;
  categoryCounts: Record<CareerCategory, number>;
  selectedDifficulty: CareerDifficulty;
  onDifficultyChange: (diff: CareerDifficulty) => void;
  sortBy: CareerSort;
  onSortChange: (sort: CareerSort) => void;
  onOpenQuiz: () => void;
}

const CATEGORIES: CareerCategory[] = [
  'All',
  'AI & Data',
  'Software Engineering',
  'Cloud & Systems',
  'Security',
  'Product & Design',
];

export function CareerFilters({
  search,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categoryCounts,
  selectedDifficulty,
  onDifficultyChange,
  sortBy,
  onSortChange,
  onOpenQuiz,
}: CareerFiltersProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Search Bar + Sort + Quiz CTA */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-faint pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Search careers by title or skills (e.g. data, python)..."
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-inset border border-border/12 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-positive focus:ring-1 focus:ring-positive"
          />
        </div>

        {/* Controls: Difficulty, Sort & Quiz Button */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Difficulty */}
          <select
            value={selectedDifficulty}
            onChange={e => onDifficultyChange(e.target.value as CareerDifficulty)}
            className="h-10 px-3 rounded-lg bg-surface-2 border border-border/12 text-xs text-text focus:outline-none focus:border-positive"
            aria-label="Filter by difficulty"
          >
            <option value="All">All Difficulties</option>
            <option value="Moderate">Moderate</option>
            <option value="High">High</option>
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={e => onSortChange(e.target.value as CareerSort)}
            className="h-10 px-3 rounded-lg bg-surface-2 border border-border/12 text-xs text-text focus:outline-none focus:border-positive"
            aria-label="Sort careers"
          >
            <option value="match">Sort by: Match %</option>
            <option value="salary">Sort by: Indicative Salary</option>
            <option value="runway">Sort by: Preparation Runway</option>
          </select>

          {/* Explore Quiz CTA */}
          <Button
            variant="secondary"
            icon={<Sparkles size={14} className="text-positive" />}
            onClick={onOpenQuiz}
          >
            Unsure? Take Quiz
          </Button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none" role="tablist">
        {CATEGORIES.map(cat => {
          const count = categoryCounts[cat] || 0;
          const isSelected = selectedCategory === cat;

          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isSelected}
              onClick={() => onCategoryChange(cat)}
              className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                isSelected
                  ? 'bg-accent text-accent-fg border-accent shadow-soft ring-1 ring-positive'
                  : 'bg-surface-2 text-text-muted border-border/12 hover:bg-surface-3 hover:text-text'
              }`}
            >
              <span>{cat}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${isSelected ? 'bg-positive-soft text-positive-text' : 'bg-surface-3 text-text-faint'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
