import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AboutPage } from '@/pages/about/AboutPage';
import { ContactPage } from '@/pages/contact/ContactPage';
import { ExperiencePage } from '@/pages/experience/ExperiencePage';
import { HomePage } from '@/pages/home/HomePage';
import { ProjectDetailPage } from '@/pages/project-detail/ProjectDetailPage';
import { ProjectsPage } from '@/pages/projects/ProjectsPage';
import { ResumePage } from '@/pages/resume/ResumePage';
import { SkillsPage } from '@/pages/skills/SkillsPage';
import { PublicLayout } from '@/widgets/public-layout/PublicLayout';

function getPreferredLang(): 'th' | 'en' {
  try {
    return localStorage.getItem('portfolio_lang') === 'en' ? 'en' : 'th';
  } catch {
    return 'th';
  }
}

export function AppRouter() {
  const defaultLang = getPreferredLang();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={`/${defaultLang}`} replace />} />

        <Route path="/:lang" element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:slug" element={<ProjectDetailPage />} />
          <Route path="skills" element={<SkillsPage />} />
          <Route path="experience" element={<ExperiencePage />} />
          <Route path="resume" element={<ResumePage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>

        <Route path="*" element={<Navigate to={`/${defaultLang}`} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
