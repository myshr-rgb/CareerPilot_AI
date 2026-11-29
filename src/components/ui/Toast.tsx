// ============================================================
// CareerPilot AI — Toast UI component
// ============================================================
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, XCircle, X } from 'lucide-react';
import { clsx } from 'clsx';
import { useToastContext, type Toast } from '../../context/ToastContext';

const icons = {
  success: <CheckCircle2 size={18} className="text-positive-text" aria-hidden />,
  info: <Info size={18} className="text-text-muted" aria-hidden />,
  error: <XCircle size={18} className="text-critical" aria-hidden />,
};

function ToastItem({ toast }: { toast: Toast }) {
  const { dismissToast } = useToastContext();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.96 }}
      transition={{ duration: 0.18 }}
      role="status"
      aria-live="polite"
      className={clsx(
        'flex items-start gap-3 p-4 rounded-xl border shadow-pop',
        'bg-surface-3 border-border/12',
        'min-w-[260px] max-w-sm',
      )}
    >
      <span className="shrink-0 mt-0.5">{icons[toast.type]}</span>
      <p className="flex-1 text-sm text-text leading-snug">{toast.message}</p>
      <button
        onClick={() => dismissToast(toast.id)}
        aria-label="Dismiss notification"
        className="text-text-faint hover:text-text rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive"
      >
        <X size={16} />
      </button>
    </motion.div>
  );
}

export function ToastContainer() {
  const { toasts } = useToastContext();

  return (
    <div
      className="fixed bottom-6 right-6 max-sm:bottom-4 max-sm:right-0 max-sm:left-0 max-sm:flex max-sm:justify-center z-[100] flex flex-col gap-2"
      aria-label="Notifications"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map(toast => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>
  );
}
