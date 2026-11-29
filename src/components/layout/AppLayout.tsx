// ============================================================
// CareerPilot AI — AppLayout component
// ============================================================
import { useState } from 'react';
import { Outlet, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { MobileDrawer } from './MobileDrawer';
import { ToastContainer } from '../ui/Toast';
import { Skeleton } from '../ui/Skeleton';
import { useApp } from '../../hooks/useApp';

export function AppLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const { state } = useApp();

  // Safe hydration check - wait until state is loaded from localStorage
  if (!state.hydrated) {
    return (
      <div className="min-h-screen bg-bg text-text flex flex-col p-6 gap-6 max-w-5xl mx-auto">
        <Skeleton className="h-14 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  // Guard: un-onboarded users are directed to /onboarding
  if (!state.profile.onboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col antialiased">
      {/* Toast Notification Mount */}
      <ToastContainer />

      {/* Mobile Drawer */}
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <div className="flex flex-1 min-h-screen">
        {/* Desktop Fixed Sidebar */}
        <div className="hidden lg:block shrink-0">
          <div className="sticky top-0 h-screen">
            <Sidebar />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Header onMenuClick={() => setDrawerOpen(true)} />

          <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 py-6 md:py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
