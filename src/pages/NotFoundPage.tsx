// ============================================================
// CareerPilot AI — NotFoundPage (404)
// ============================================================
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Home, Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-bg text-text flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-2xl bg-surface border border-border/12 p-8 shadow-pop text-center flex flex-col items-center gap-6">
        <div className="h-16 w-16 rounded-2xl bg-surface-3 flex items-center justify-center text-warning">
          <Compass size={32} aria-hidden="true" />
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-serif text-5xl font-bold text-accent-fg">404</span>
          <h1 className="font-serif text-2xl font-semibold text-text">Page Not Found</h1>
          <p className="text-sm text-text-muted leading-relaxed">
            The career coordinate or page you are looking for does not exist or has been moved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/dashboard">
            <Button variant="primary" icon={<Home size={16} />}>
              Back to Dashboard
            </Button>
          </Link>
          <Link to="/careers">
            <Button variant="secondary">
              Explore Careers
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
