// ============================================================
// CareerPilot AI — Global Search Modal (Command Palette)
// ============================================================
import { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search, X, Compass, Radar, Route, FolderKanban,
  ClipboardCheck, LineChart, Briefcase, Bot, User, LayoutDashboard,
  Brain, Code2, ArrowRight, CornerDownLeft
} from 'lucide-react';
import { CAREERS } from '../../data/careers';
import { SKILLS } from '../../data/skills';
import { PROJECTS } from '../../data/projects';
import { RESOURCES } from '../../data/resources';
import { INTERVIEW_QUESTIONS } from '../../data/interviewQuestions';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  initialQuery?: string;
}

interface SearchResultItem {
  id: string;
  type: 'Page' | 'Career' | 'Skill' | 'Project' | 'Resource' | 'Question';
  title: string;
  subtitle?: string;
  url: string;
  icon: any;
  category?: string;
}

const PAGE_ITEMS: SearchResultItem[] = [
  { id: 'page-dash', type: 'Page', title: 'Dashboard', subtitle: 'Overview, active goals & milestones', url: '/dashboard', icon: LayoutDashboard },
  { id: 'page-careers', type: 'Page', title: 'Career Explorer', subtitle: 'Discover & compare technical career paths', url: '/careers', icon: Compass },
  { id: 'page-assess', type: 'Page', title: 'Skill Assessment', subtitle: 'Take diagnostic tests to evaluate skills', url: '/assessment', icon: ClipboardCheck },
  { id: 'page-gaps', type: 'Page', title: 'Skill Gap Analysis', subtitle: 'Target vs current proficiency analysis', url: '/skill-gap', icon: Radar },
  { id: 'page-roadmap', type: 'Page', title: 'AI Learning Roadmap', subtitle: 'Personalised week-by-week study plan', url: '/roadmap', icon: Route },
  { id: 'page-projects', type: 'Page', title: 'Project Hub', subtitle: 'Hands-on capstone and portfolio projects', url: '/projects', icon: FolderKanban },
  { id: 'page-progress', type: 'Page', title: 'My Progress', subtitle: 'Analytics, activity streaks & badges', url: '/progress', icon: LineChart },
  { id: 'page-prep', type: 'Page', title: 'Career Preparation', subtitle: 'Resume tips, checklists & interview Qs', url: '/preparation', icon: Briefcase },
  { id: 'page-mentor', type: 'Page', title: 'AI Career Mentor', subtitle: 'Chat with AI mentor for instant advice', url: '/mentor', icon: Bot },
  { id: 'page-profile', type: 'Page', title: 'My Profile', subtitle: 'Edit goal career & daily study hours', url: '/profile', icon: User },
];

export function SearchModal({ open, onClose, initialQuery = '' }: SearchModalProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Reset query when modal opens
  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open, initialQuery]);

  // Global keydown shortcut Ctrl+K or / to toggle
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [open, onClose]);

  // Search filter logic
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const items: SearchResultItem[] = [];

    // Filter Pages
    PAGE_ITEMS.forEach(p => {
      if (p.title.toLowerCase().includes(q) || (p.subtitle && p.subtitle.toLowerCase().includes(q))) {
        items.push(p);
      }
    });

    // Filter Careers
    CAREERS.forEach(c => {
      if (
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.tools.some(t => t.toLowerCase().includes(q)) ||
        c.interestTags.some(t => t.toLowerCase().includes(q))
      ) {
        items.push({
          id: `career-${c.id}`,
          type: 'Career',
          title: c.title,
          subtitle: `${c.category} • ${c.tagline}`,
          url: '/careers',
          icon: Brain,
          category: c.category,
        });
      }
    });

    // Filter Skills
    SKILLS.forEach(s => {
      if (s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)) {
        items.push({
          id: `skill-${s.id}`,
          type: 'Skill',
          title: s.name,
          subtitle: `Category: ${s.category}`,
          url: '/skill-gap',
          icon: Code2,
          category: s.category,
        });
      }
    });

    // Filter Projects
    PROJECTS.forEach(p => {
      if (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      ) {
        items.push({
          id: `proj-${p.id}`,
          type: 'Project',
          title: p.title,
          subtitle: `${p.difficulty} • ${p.summary}`,
          url: '/projects',
          icon: FolderKanban,
        });
      }
    });

    // Filter Resources
    RESOURCES.slice(0, 30).forEach(r => {
      if (r.title.toLowerCase().includes(q)) {
        items.push({
          id: `res-${r.id}`,
          type: 'Resource',
          title: r.title,
          subtitle: `Resource (${r.type}) for ${r.skillId}`,
          url: '/preparation',
          icon: Briefcase,
        });
      }
    });

    // Filter Interview Questions
    INTERVIEW_QUESTIONS.forEach(iq => {
      if (iq.question.toLowerCase().includes(q) || iq.answer.toLowerCase().includes(q)) {
        items.push({
          id: `iq-${iq.id}`,
          type: 'Question',
          title: iq.question,
          subtitle: `${iq.category} question for ${iq.careerId}`,
          url: '/preparation',
          icon: Briefcase,
        });
      }
    });

    return items.slice(0, 15); // limit top 15 results
  }, [query]);

  // Handle item click
  const handleSelect = (item: SearchResultItem) => {
    onClose();
    navigate(item.url);
  };

  // Keyboard navigation within list
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (results.length > 0 ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[selectedIndex]) {
        handleSelect(results[selectedIndex]);
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal
          aria-label="Global Search"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-bg/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-xl rounded-2xl bg-surface border border-border/16 shadow-pop overflow-hidden flex flex-col max-h-[80vh] z-10"
            onKeyDown={handleKeyDown}
          >
            {/* Search Bar Input */}
            <div className="relative flex items-center px-4 py-3.5 border-b border-border/12 bg-surface-2">
              <Search size={20} className="text-positive-text shrink-0 mr-3" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search careers, skills, roadmaps, projects, questions..."
                className="w-full bg-transparent text-sm text-text placeholder:text-text-faint focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 rounded-md text-text-muted hover:text-text hover:bg-surface-3 transition-colors mr-2"
                  aria-label="Clear search query"
                >
                  <X size={16} />
                </button>
              )}
              <kbd className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-surface-inset border border-border/12 text-text-faint">
                ESC
              </kbd>
            </div>

            {/* Results or Quick Suggestions */}
            <div ref={listRef} className="flex-1 overflow-y-auto p-2 divide-y divide-border/8">
              {query.trim() === '' ? (
                <div className="p-4 space-y-4">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-text-faint px-2">
                      Quick Navigation
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2">
                      {PAGE_ITEMS.slice(0, 6).map(p => {
                        const Icon = p.icon;
                        return (
                          <button
                            key={p.id}
                            onClick={() => handleSelect(p)}
                            className="flex items-center gap-3 p-2.5 rounded-lg text-left hover:bg-surface-3 transition-colors group"
                          >
                            <div className="p-2 rounded-md bg-accent/30 text-positive-text group-hover:bg-positive/20">
                              <Icon size={16} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-text truncate">{p.title}</p>
                              <p className="text-[10px] text-text-faint truncate">{p.subtitle}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-text-faint px-2">
                      Popular Search Topics
                    </span>
                    <div className="flex flex-wrap gap-2 mt-2 px-2">
                      {['Frontend', 'AI/ML Engineer', 'Python', 'React', 'Data Scientist', 'DevOps', 'SQL', 'Cybersecurity'].map(tag => (
                        <button
                          key={tag}
                          onClick={() => setQuery(tag)}
                          className="px-2.5 py-1 rounded-full bg-surface-3 text-xs text-text-muted hover:text-text hover:bg-positive/20 hover:border-positive/30 border border-border/12 transition-colors"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="py-12 text-center text-text-muted space-y-2">
                  <Search size={32} className="mx-auto text-text-faint opacity-50" />
                  <p className="text-sm font-medium">No results found for "{query}"</p>
                  <p className="text-xs text-text-faint">Try searching for "React", "Python", "Full Stack", or "Dashboard"</p>
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="px-3 py-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-text-faint">
                    <span>Found {results.length} result{results.length === 1 ? '' : 's'}</span>
                    <span>Use ↑↓ to navigate, ↵ to select</span>
                  </div>
                  {results.map((item, idx) => {
                    const Icon = item.icon;
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelect(item)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center justify-between gap-3 p-3 rounded-lg text-left transition-colors ${
                          isSelected
                            ? 'bg-positive/20 text-text border border-positive/30'
                            : 'hover:bg-surface-3 text-text-muted'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`p-2 rounded-lg shrink-0 ${isSelected ? 'bg-positive text-bg' : 'bg-surface-3 text-positive-text'}`}>
                            <Icon size={16} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-text truncate">{item.title}</span>
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-inset text-text-faint border border-border/10 shrink-0">
                                {item.type}
                              </span>
                            </div>
                            {item.subtitle && (
                              <p className="text-[11px] text-text-faint truncate mt-0.5">{item.subtitle}</p>
                            )}
                          </div>
                        </div>
                        <div className="shrink-0 text-text-faint flex items-center gap-1 text-xs">
                          {isSelected ? <CornerDownLeft size={14} className="text-positive-text" /> : <ArrowRight size={14} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 bg-surface-2 border-t border-border/12 flex items-center justify-between text-[11px] text-text-faint">
              <span>Press <kbd className="px-1 py-0.5 rounded bg-surface-inset border border-border/12 font-mono">ESC</kbd> to close</span>
              <span>CareerPilot AI Global Search</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
