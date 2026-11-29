import { MentorChat } from '../components/mentor/MentorChat';
import { PageHeader } from '../components/layout/PageHeader';

export function MentorPage() {
  return <div className="max-w-4xl mx-auto space-y-6"><PageHeader title="AI Career Mentor" description="Talk through your next task, skill gaps, or interview preparation." /><MentorChat /></div>;
}
