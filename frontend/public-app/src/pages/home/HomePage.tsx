import { ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  useExperiencesQuery,
  useProfileQuery,
  useProjectsQuery,
  useSkillsQuery,
} from '@/entities/portfolio/api/portfolioApi';
import { ProjectCard } from '@/entities/portfolio/ui/ProjectCard';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import { normalizeLang, pickLocalized, UI_TEXT } from '@/shared/lib/i18n';
import { EmptyState, LoadingState } from '@/shared/ui/States';

export function HomePage() {
  const { lang: rawLang } = useParams<{ lang: string }>();
  const lang = normalizeLang(rawLang);
  const t = UI_TEXT[lang];

  useDocumentMeta(`Portfolio | ${t.hero.headline}`, t.hero.subtitle);

  const profileQuery = useProfileQuery();
  const featuredProjectsQuery = useProjectsQuery({ featured: true, limit: 3 });
  const skillsQuery = useSkillsQuery();
  const experiencesQuery = useExperiencesQuery();

  const profile = profileQuery.data;

  return (
    <div>
      {/* Hero Section with subtle Apple-style ambient gradient */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-indigo-50/30 to-bg-primary">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center relative">
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-blue-200/80 bg-blue-50/80 text-xs font-medium text-accent">
              {t.hero.eyebrow}
            </span>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-text-primary leading-[1.08]">
              Transforming Ideas Into{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                Digital Solutions.
              </span>
            </h1>
            <p className="text-base sm:text-xl text-text-secondary leading-relaxed">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                to={`/${lang}/projects`}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-accent text-white text-sm font-medium shadow-sm shadow-blue-500/25 hover:opacity-95 transition"
              >
                {t.hero.viewProjects}
              </Link>
              <Link
                to={`/${lang}/contact`}
                className="w-full sm:w-auto px-6 py-3 rounded-full border border-border-subtle bg-bg-primary text-text-primary text-sm font-medium hover:bg-bg-secondary transition"
              >
                {t.hero.contactMe}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      {profile && (
        <section className="bg-bg-secondary/70 border-y border-border-subtle">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-3">
            <p className="text-xs uppercase tracking-widest text-accent font-medium">
              {pickLocalized(lang, profile.titleTh, profile.titleEn)}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {pickLocalized(lang, profile.fullNameTh, profile.fullNameEn)}
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              {pickLocalized(lang, profile.bioTh, profile.bioEn)}
            </p>
          </div>
        </section>
      )}

      {/* Featured Projects */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {t.sections.featuredProjects}
          </h2>
          <Link
            to={`/${lang}/projects`}
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            <span>{t.sections.viewAllProjects}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {featuredProjectsQuery.isLoading ? (
          <LoadingState label={t.common.loading} />
        ) : !featuredProjectsQuery.data?.items.length ? (
          <EmptyState title={t.projects.noProjects} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjectsQuery.data.items.map((project) => (
              <ProjectCard key={project.id} project={project} lang={lang} />
            ))}
          </div>
        )}
      </section>

      {/* Skills & Experience Overview */}
      <section className="bg-bg-secondary/50 border-t border-border-subtle">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold tracking-tight">
                {t.sections.skillsOverview}
              </h2>
              <Link
                to={`/${lang}/skills`}
                className="text-xs font-medium text-accent hover:underline"
              >
                {t.projects.viewDetails}
              </Link>
            </div>
            {skillsQuery.data && skillsQuery.data.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {skillsQuery.data.slice(0, 12).map((skill) => (
                  <span
                    key={skill.id}
                    className="px-3.5 py-1.5 rounded-full border border-blue-200/70 bg-blue-50/50 text-xs font-medium text-text-primary"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-secondary">-</p>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold tracking-tight">
                {t.sections.experienceOverview}
              </h2>
              <Link
                to={`/${lang}/experience`}
                className="text-xs font-medium text-accent hover:underline"
              >
                {t.projects.viewDetails}
              </Link>
            </div>
            {experiencesQuery.data && experiencesQuery.data.length > 0 ? (
              <div className="space-y-3">
                {experiencesQuery.data.slice(0, 3).map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-2xl border border-border-subtle bg-bg-primary p-4"
                  >
                    <p className="text-sm font-medium">
                      {pickLocalized(lang, exp.positionTh, exp.positionEn)}
                    </p>
                    <p className="text-xs text-text-secondary mt-0.5">
                      {exp.organization} • {exp.startDate.slice(0, 7)} –{' '}
                      {exp.isCurrent
                        ? t.common.present
                        : exp.endDate?.slice(0, 7) ?? '-'}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-secondary">-</p>
            )}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="rounded-3xl bg-gradient-to-br from-[#1D1D1F] via-[#1E293B] to-[#0F172A] text-white px-6 py-14 sm:p-16 text-center space-y-5 shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {t.sections.contactCtaTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            {t.sections.contactCtaSubtitle}
          </p>
          <Link
            to={`/${lang}/contact`}
            className="inline-flex px-6 py-3 rounded-full bg-accent text-white text-sm font-medium hover:opacity-95 transition shadow-md shadow-blue-500/30"
          >
            {t.hero.contactMe}
          </Link>
        </div>
      </section>
    </div>
  );
}
