import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from '@/features/auth/model/AuthContext';
import { CategoriesPage } from '@/pages/categories/CategoriesPage';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { EducationPage } from '@/pages/education/EducationPage';
import { ExperiencePage } from '@/pages/experience/ExperiencePage';
import { LoginPage } from '@/pages/login/LoginPage';
import { MediaPage } from '@/pages/media/MediaPage';
import { MessagesPage } from '@/pages/messages/MessagesPage';
import { ProfilePage } from '@/pages/profile/ProfilePage';
import { ProjectsPage } from '@/pages/projects/ProjectsPage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import { SkillsPage } from '@/pages/skills/SkillsPage';
import { TechnologiesPage } from '@/pages/technologies/TechnologiesPage';
import { LoadingState } from '@/shared/ui/States';
import { AdminLayout } from '@/widgets/admin-layout/AdminLayout';

function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-secondary">
        <LoadingState label="กำลังตรวจสอบสิทธิ์..." />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="technologies" element={<TechnologiesPage />} />
            <Route path="media" element={<MediaPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="skills" element={<SkillsPage />} />
            <Route path="experience" element={<ExperiencePage />} />
            <Route path="education" element={<EducationPage />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
