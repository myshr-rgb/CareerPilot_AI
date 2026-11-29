// ============================================================
// CareerPilot AI — ErrorBoundary component
// ============================================================
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertOctagon, RotateCcw } from 'lucide-react';
import { resetToSeed } from '../../data/seed';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[ErrorBoundary caught error]', error, errorInfo);
  }

  private handleReset = () => {
    resetToSeed();
    window.location.href = '/dashboard';
  };

  public override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-bg text-text flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-surface border border-border/12 p-8 shadow-pop text-center flex flex-col items-center gap-5">
            <div className="rounded-full bg-critical/15 p-4 text-critical">
              <AlertOctagon size={32} aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="font-serif text-2xl font-semibold text-text">
                Something went wrong
              </h1>
              <p className="text-sm text-text-muted leading-relaxed">
                An unexpected error occurred while loading this page. You can restore the app by resetting to the demo data.
              </p>
            </div>
            <button
              onClick={this.handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-lg font-semibold h-10 px-5 text-sm bg-accent text-accent-fg hover:bg-accent-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive"
            >
              <RotateCcw size={16} aria-hidden="true" />
              Reset demo data
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
