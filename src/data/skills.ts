// ============================================================
// CareerPilot AI — Skill Taxonomy
// ============================================================
import type { Skill } from '../types';

export const SKILLS: Skill[] = [
  { id: 'python', name: 'Python', category: 'Programming', icon: 'Code2' },
  { id: 'sql', name: 'SQL & Databases', category: 'Data', icon: 'Database' },
  { id: 'math-stats', name: 'Math & Statistics', category: 'Foundations', icon: 'Calculator' },
  { id: 'ml', name: 'Machine Learning', category: 'AI & Data', icon: 'Brain' },
  { id: 'deep-learning', name: 'Deep Learning', category: 'AI & Data', icon: 'Cpu' },
  { id: 'data-viz', name: 'Data Visualization', category: 'Data', icon: 'BarChart3' },
  { id: 'dsa', name: 'Data Structures & Algorithms', category: 'Programming', icon: 'GitBranch' },
  { id: 'git', name: 'Git & Version Control', category: 'Tools', icon: 'GitMerge' },
  { id: 'html-css', name: 'HTML & CSS', category: 'Web', icon: 'Layout' },
  { id: 'javascript', name: 'JavaScript / TypeScript', category: 'Web', icon: 'FileCode' },
  { id: 'react', name: 'React / Frontend Frameworks', category: 'Web', icon: 'Component' },
  { id: 'backend-apis', name: 'Backend & APIs', category: 'Web', icon: 'Server' },
  { id: 'cloud', name: 'Cloud Platforms', category: 'Cloud & Systems', icon: 'Cloud' },
  { id: 'devops', name: 'DevOps & CI/CD', category: 'Cloud & Systems', icon: 'Settings2' },
  { id: 'linux-networking', name: 'Linux & Networking', category: 'Cloud & Systems', icon: 'Terminal' },
  { id: 'security', name: 'Cybersecurity', category: 'Security', icon: 'Shield' },
  { id: 'ui-ux', name: 'UI/UX Design', category: 'Design', icon: 'Palette' },
];

export const SKILL_MAP = Object.fromEntries(SKILLS.map(s => [s.id, s])) as Record<string, Skill>;
