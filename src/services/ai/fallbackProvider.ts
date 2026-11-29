// ============================================================
// CareerPilot AI — Deterministic Fallback Provider
// Guaranteed responses without API keys or network dependencies.
// ============================================================
import type { AIProvider, MentorRequest, GapPlanRequest, ImprovementPlan, PlanPriority } from './types';
import { RESOURCES_BY_SKILL } from '../../data/resources';

export class FallbackProvider implements AIProvider {
  public async mentor(req: MentorRequest): Promise<string> {
    const { message, context } = req;
    const lower = message.toLowerCase();
    const name = context.name || 'there';
    const target = context.careerTitle || 'your target career';
    const topGap = context.topGaps[0];

    if (/mock interview/.test(lower)) {
      return 'Let’s practice for the ' + target + ' role. Tell me about a project where you used ' +
        (topGap?.skill ?? 'a core technical skill') + '. What problem did you solve, and how did you check your result?';
    }

    // Intent: Next task / today
    if (/next|today|task|start|sprint/.test(lower)) {
      if (context.nextTask) {
        return `Hi ${name}! Today's priority task is "${context.nextTask}". Dedicate ${context.hoursPerDay} hours to this sprint without multitasking. You are currently at ${context.progressPct}% roadmap completion!`;
      }
      return `Hi ${name}, you've completed all scheduled tasks in your current sprint! Take a diagnostic skill assessment or start a capstone project in the Project Hub to keep progressing.`;
    }

    // Intent: Gaps / weaknesses
    if (/gap|weak|improve|struggl|score|level/.test(lower)) {
      if (topGap) {
        return `Looking at your diagnostic matrix for ${target}, your biggest growth opportunity is in ${topGap.skill.toUpperCase()} (${topGap.gap} points below benchmark, marked ${topGap.severity.toUpperCase()}). I recommend focusing your next 2 study sessions exclusively on this area.`;
      }
      return `Your skill levels are currently meeting the target thresholds for ${target}! Keep building hands-on projects to reinforce your portfolio.`;
    }

    // Intent: Resources / courses
    if (/resource|learn|course|tutorial|book|docs|video/.test(lower)) {
      const skillId = topGap ? topGap.skill.toLowerCase().replace(/\s+/g, '-') : 'python';
      const resources = RESOURCES_BY_SKILL[skillId] || RESOURCES_BY_SKILL['python'] || [];
      const topRes = resources[0];
      if (topRes) {
        return `For mastering ${topGap?.skill || 'core fundamentals'}, I highly recommend "${topRes.title}". It's a high-yield ${topRes.type} taking roughly ${topRes.estHours} hours. You can find direct links to it in your Roadmap task checklist.`;
      }
      return `Check out the curated resources attached to each task in your AI Learning Roadmap. Every task is linked to tested tutorials and documentation.`;
    }

    // Intent: Interview / mock prep
    if (/interview|mock|placement|question|hr|technical/.test(lower)) {
      return `For ${target} interviews, practice explaining the fundamental trade-offs in your projects. Expect questions on data structures, algorithmic complexity, and domain problem-solving. Head over to Career Preparation to review typical interview questions and model answers!`;
    }

    // Intent: Project / portfolio / resume
    if (/project|portfolio|resume|github|build/.test(lower)) {
      return `Recruiters look for end-to-end ownership. Rather than small toy scripts, build a complete application with data cleaning, an API or model, and a documented README with screenshots. Check the Project Hub for curated templates matching ${target}!`;
    }

    // Intent: Motivation / stuck / tired
    if (/motivat|stuck|tired|burnout|hard|difficult|overwhelm/.test(lower)) {
      return `Engineering journeys are a marathon, ${name}. You've already reached ${context.progressPct}% progress toward becoming an ${target}. Break down today's task into a single 30-minute block. Small consistent steps compound into big breakthroughs.`;
    }

    // Intent: Roadmap / plan
    if (/roadmap|plan|week|timeline|schedule/.test(lower)) {
      return `You have ${context.weeksLeft} weeks in your master timeline at ${context.hoursPerDay} hours/day. Stay focused on your active phase tasks. Completing each phase unlocks milestones and updates your readiness score automatically.`;
    }

    // Default response: Contextual summary + guidance
    return `Hi ${name}! You are currently tracking toward ${target} with ${context.progressPct}% roadmap progress. Your current top priority is ${topGap ? `${topGap.skill} (${topGap.severity})` : 'completing daily roadmap tasks'}. How would you like to proceed today? You can ask me about next tasks, interview prep, or project ideas.`;
  }

  public async plan(req: GapPlanRequest): Promise<ImprovementPlan> {
    const sortedGaps = [...req.gaps].sort((a, b) => b.gap - a.gap);
    const criticalGaps = sortedGaps.filter(g => g.severity === 'critical' || g.severity === 'moderate');
    const targetGaps = criticalGaps.length > 0 ? criticalGaps : sortedGaps.slice(0, 3);

    const totalWeeklyCapacity = req.hoursPerDay * 7;
    const hoursPerPriority = Math.max(2, Math.floor(totalWeeklyCapacity / Math.max(1, targetGaps.length)));

    const priorities: PlanPriority[] = targetGaps.map(g => {
      const skillName = g.skillId.replace(/-/g, ' ');
      return {
        skill: skillName,
        severity: g.severity,
        actions: [
          `Review core fundamentals and documentation for ${skillName} (2 sessions)`,
          `Complete hands-on coding exercises and implement a miniature mini-project in ${skillName}`,
        ],
        weeklyHours: hoursPerPriority,
      };
    });

    return {
      summary: `A high-yield ${req.weeks}-week tactical improvement plan tailored for ${req.careerTitle}, targeting ${targetGaps.length} priority competency gaps.`,
      priorities,
      weeklyRhythm: `Dedicate ${req.hoursPerDay} hours daily. Weekdays: theory + practice tasks (70%). Weekends: project integration + review (30%).`,
      motivation: `Focusing on your critical gaps will deliver the highest boost to your career match and readiness score.`,
    };
  }
}
