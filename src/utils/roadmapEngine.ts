// ============================================================
// CareerPilot AI — Roadmap Engine (pure functions)
// ============================================================
import type { Career, Roadmap, RoadmapPhase, RoadmapTask, SkillGap, SkillId } from '../types';
import { RESOURCES_BY_SKILL } from '../data/resources';
import { PROJECTS } from '../data/projects';
import {
  MIN_PHASES, MAX_PHASES, WEEKS_PER_PHASE,
  TASKS_PER_PHASE_MIN, TASKS_PER_PHASE_MAX,
} from '../data/constants';
import { clamp, generateId, safeDivide } from './format';

interface GenerateRoadmapInput {
  career: Career;
  gaps: SkillGap[];
  hoursPerDay: number;
  weeks: number;
  now?: Date;
}

/** Sort severity priority: critical > moderate > low, then weight desc */
function sortGaps(gaps: SkillGap[]): SkillGap[] {
  const severityOrder: Record<string, number> = { critical: 0, moderate: 1, low: 2, strength: 3 };
  return [...gaps]
    .filter(g => g.severity !== 'strength')
    .sort((a, b) => {
      const diff = severityOrder[a.severity] - severityOrder[b.severity];
      if (diff !== 0) return diff;
      return b.weight - a.weight;
    });
}

function pickTasksForSkill(skillId: SkillId, count: number, existingIds: Set<string>): RoadmapTask[] {
  const resources = (RESOURCES_BY_SKILL[skillId] ?? []).filter(r => !existingIds.has(r.url));
  const picked = resources.slice(0, count);
  return picked.map(r => ({
    id: generateId('task'),
    title: `Study: ${r.title}`,
    skillId,
    estMinutes: Math.round(r.estHours * 60 * 0.4), // 40% of estimated resource time per task
    resourceTitle: r.title,
    resourceUrl: r.url,
    done: false,
  }));
}

/** Main roadmap generation function */
export function generateRoadmap(input: GenerateRoadmapInput): Roadmap {
  const { career, gaps, hoursPerDay, weeks, now = new Date() } = input;
  const sortedGaps = sortGaps(gaps);

  const phaseCount = clamp(Math.round(weeks / WEEKS_PER_PHASE), Math.min(MIN_PHASES, Math.floor(weeks / 2)), MAX_PHASES);


  const phases: RoadmapPhase[] = [];
  const usedResourceIds = new Set<string>();

  // Allocate skills to phases proportionally
  const gapChunks: SkillGap[][] = Array.from({ length: phaseCount }, () => []);
  sortedGaps.forEach((gap, i) => {
    gapChunks[i % Math.max(1, phaseCount - 1)].push(gap);
  });

  const phaseLabels = ['Foundation', 'Core Skills', 'Advanced Topics', 'Specialisation', 'Capstone Prep', 'Portfolio & Interview'];

  for (let p = 0; p < phaseCount; p++) {
    const isLastPhase = p === phaseCount - 1;
    const phaseGaps = gapChunks[p];
    const weekStart = Math.floor(p * weeks / phaseCount) + 1;
    const weekEnd = isLastPhase ? weeks : Math.floor((p + 1) * weeks / phaseCount);

    // Target minutes for this phase
    const targetMinutes = hoursPerDay * 60 * 5 * (weekEnd - weekStart + 1) * 0.7;

    const tasks: RoadmapTask[] = [];

    if (isLastPhase) {
      // Final phase: capstone + interview prep tasks
      const capstoneTasks: RoadmapTask[] = [
        {
          id: generateId('task'),
          title: `Complete Capstone Project: ${career.title}`,
          skillId: (phaseGaps[0]?.skillId ?? career.requiredSkills[0].skillId) as SkillId,
          estMinutes: 240,
          resourceTitle: 'Capstone Project Guide',
          resourceUrl: 'https://github.com',
          done: false,
        },
        {
          id: generateId('task'),
          title: 'Review interview questions for your career',
          skillId: (phaseGaps[0]?.skillId ?? career.requiredSkills[0].skillId) as SkillId,
          estMinutes: 90,
          resourceTitle: 'CareerPilot Interview Prep',
          resourceUrl: '/preparation',
          done: false,
        },
        {
          id: generateId('task'),
          title: 'Update portfolio and GitHub profile',
          skillId: 'git',
          estMinutes: 120,
          resourceTitle: 'GitHub Profile Guide',
          resourceUrl: 'https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile',
          done: false,
        },
        {
          id: generateId('task'),
          title: 'Build your resume and LinkedIn',
          skillId: 'git',
          estMinutes: 90,
          resourceTitle: 'Resume Tips',
          resourceUrl: '/preparation',
          done: false,
        },
      ];
      tasks.push(...capstoneTasks);

      // Find a matching capstone project
      const matchingProject = PROJECTS.find(proj =>
        proj.careerIds.includes(career.id) && proj.difficulty === 'Intermediate'
      ) ?? PROJECTS.find(proj => proj.careerIds.includes(career.id));

      if (matchingProject) capstoneTasks[0].resourceUrl = '/projects?project=' + matchingProject.id;
      phases.push({
        id: generateId('phase'),
        title: phaseLabels[Math.min(p, phaseLabels.length - 1)],
        summary: `Bring it all together — complete your capstone project, polish your portfolio, and prepare for interviews.`,
        weekStart,
        weekEnd,
        tasks,
        capstoneProjectId: matchingProject?.id,
      });
    } else {
      // Normal phase
      let minutesBudget = targetMinutes;
      const skillsToUse = phaseGaps.length > 0 ? phaseGaps : [{ skillId: career.requiredSkills[0].skillId as SkillId, gap: 50, severity: 'moderate' as const, current: 30, target: 80, weight: 20 }];

      for (const gap of skillsToUse) {
        if (minutesBudget <= 0) break;
        const tasksForSkill = pickTasksForSkill(
          gap.skillId as SkillId,
          clamp(Math.ceil(safeDivide(gap.weight, 100) * TASKS_PER_PHASE_MAX), 1, 2),
          usedResourceIds
        );
        for (const t of tasksForSkill) {
          if (tasks.length >= TASKS_PER_PHASE_MAX) break;
          tasks.push(t);
          usedResourceIds.add(t.resourceUrl);
          minutesBudget -= t.estMinutes;
        }
      }

      // Ensure at least TASKS_PER_PHASE_MIN tasks
      if (tasks.length < TASKS_PER_PHASE_MIN) {
        const fallbackSkill = career.requiredSkills[0].skillId as SkillId;
        const extra = pickTasksForSkill(fallbackSkill, TASKS_PER_PHASE_MIN - tasks.length, usedResourceIds);
        tasks.push(...extra);
        extra.forEach(task => usedResourceIds.add(task.resourceUrl));
      }

      while (tasks.length < TASKS_PER_PHASE_MIN) {
        const skillId = skillsToUse[0].skillId;
        const resource = RESOURCES_BY_SKILL[skillId]?.[0];
        const action = ['Review the fundamentals', 'Work through an example', 'Document a worked example'][tasks.length];
        tasks.push({ id: generateId('task'), title: action + ' in ' + skillId, skillId,
          resourceTitle: resource?.title ?? 'Project Hub', resourceUrl: resource?.url ?? '/projects',
          estMinutes: 60, done: false });
      }
      const skillNames = [...new Set(skillsToUse.map(g => g.skillId.replace(/-/g, ' ')))].slice(0, 2).join(' & ');
      phases.push({
        id: generateId('phase'),
        title: phaseLabels[Math.min(p, phaseLabels.length - 1)],
        summary: `Focus on building ${skillNames}. Complete ${tasks.length} learning tasks this phase.`,
        weekStart,
        weekEnd,
        tasks,
      });
    }
  }

  for (const phase of phases) {
    const budget = hoursPerDay * 60 * 5 * (phase.weekEnd - phase.weekStart + 1) * 0.7;
    const total = phase.tasks.reduce((sum, task) => sum + task.estMinutes, 0);
    phase.tasks.forEach(task => { task.estMinutes = Math.max(1, Math.round(budget * task.estMinutes / total)); });
  }
  return {
    careerId: career.id,
    generatedAt: now.toISOString(),
    phases,
  };
}

/** Derive roadmap progress stats */
export function deriveRoadmapProgress(roadmap: Roadmap): {
  totalTasks: number;
  doneTasks: number;
  pct: number;
  phaseStatuses: Array<'mastered' | 'active' | 'upcoming'>;
  milestonesDone: number;
} {
  const totalTasks = roadmap.phases.reduce((s, p) => s + p.tasks.length, 0);
  const doneTasks = roadmap.phases.reduce((s, p) => s + p.tasks.filter(t => t.done).length, 0);
  const pct = clamp(Math.round(safeDivide(doneTasks, totalTasks) * 100), 0, 100);

  let activeSet = false;
  const phaseStatuses = roadmap.phases.map(phase => {
    const allDone = phase.tasks.every(t => t.done);
    if (allDone) return 'mastered' as const;
    if (!activeSet) {
      activeSet = true;
      return 'active' as const;
    }
    return 'upcoming' as const;
  });

  const milestonesDone = phaseStatuses.filter(s => s === 'mastered').length;

  return { totalTasks, doneTasks, pct, phaseStatuses, milestonesDone };
}

export function projectedCompletion(roadmap: Roadmap, startDate: string, weeks: number, hours: number, today = new Date()): Date {
  const remaining = roadmap.phases.flatMap(p => p.tasks).reduce((sum, task) => sum + (task.done ? 0 : task.estMinutes), 0);
  const target = new Date(startDate);
  target.setDate(target.getDate() + weeks * 7);
  const pace = new Date(today);
  pace.setDate(pace.getDate() + Math.ceil(remaining / (60 * Math.max(1, hours))));
  return new Date(Math.max(target.getTime(), pace.getTime()));
}
