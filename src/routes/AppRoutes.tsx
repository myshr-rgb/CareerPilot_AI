// ============================================================
// CareerPilot AI — AppRoutes
// ============================================================
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { useApp } from '../hooks/useApp';

import { DashboardPage } from '../pages/DashboardPage';
import { CareerExplorerPage } from '../pages/CareerExplorerPage';
import { AssessmentPage } from '../pages/AssessmentPage';
import { SkillGapPage } from '../pages/SkillGapPage';
import { RoadmapPage } from '../pages/RoadmapPage';
import { ProjectHubPage } from '../pages/ProjectHubPage';
import { ProgressPage } from '../pages/ProgressPage';
import { PreparationPage } from '../pages/PreparationPage';
import { MentorPage } from '../pages/MentorPage';
import { ProfilePage } from '../pages/ProfilePage';
import { OnboardingPage } from '../pages/OnboardingPage';
import { NotFoundPage } from '../pages/NotFoundPage';

function RootRedirect() {
  const { state } = useApp();
  if (!state.hydrated) return null;
  return <Navigate to={state.profile.onboarded ? '/dashboard' : '/onboarding'} replace />;
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Root redirect */}
      <Route path="/" element={<RootRedirect />} />

      {/* Onboarding outside of AppLayout */}
      <Route path="/onboarding" element={<OnboardingPage />} />

      {/* Authenticated / Onboarded layout shell routes */}
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/careers" element={<CareerExplorerPage />} />
        <Route path="/assessment" element={<AssessmentPage />} />
        <Route path="/skill-gap" element={<SkillGapPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/projects" element={<ProjectHubPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/preparation" element={<PreparationPage />} />
        <Route path="/mentor" element={<MentorPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      {/* 404 Catch-All */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
