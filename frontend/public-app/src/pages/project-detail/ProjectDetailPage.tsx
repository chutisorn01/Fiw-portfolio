import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useProjectDetailQuery } from '@/entities/portfolio/api/portfolioApi';
import { ProjectCard } from '@/entities/portfolio/ui/ProjectCard';
import { env } from '@/shared/config/env';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import { normalizeLang, pickLocalized, UI_TEXT } from '@/shared/lib/i18n';
import { ErrorState, LoadingState } from '@/shared/ui/States';

export function ProjectDetailPage() {
  const { lang: rawLang, slug = '' } = useParams<{
    lang: string;
    slug: string;
  }>();
  const lang = normalizeLang(rawLang);
  const t = UI_TEXT[lang];

  const { data, isLoading, isError, refetch } = useProjectDetailQuery(slug);
  const project = data?.project;

  const name = project
    ? pickLocalized(lang, project.nameTh, project.nameEn)
    : 'Project';
  const shortDesc = project
    ? pickLocalized(
        lang,
        project.shortDescriptionTh,
        project.shortDescriptionEn,
      )
    : '';

  useDocumentMeta(`${name} | Portfolio`, shortDesc);

  if (isLoading) return <LoadingState label={t.common.loading} />;
  if (isError || !project) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-6">
        <Link
          to={`/${lang}/projects`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t.projects.backToProjects}</span>
        </Link>
        <ErrorState
          message={t.common.error}
          retryLabel={t.common.retry}
          onRetry={() => void refetch()}
        />
      </div>
    );
  }

  const sections = [
    {
      title: t.projects.overview,
      body: pickLocalized(lang, project.overviewTh, project.overviewEn),
    },
    {
      title: t.projects.problem,
      body: pickLocalized(lang, project.problemTh, project.problemEn),
    },
    {
      title: t.projects.objectives,
      body: pickLocalized(lang, project.objectivesTh, project.objectivesEn),
    },
    {
      title: t.projects.solution,
      body: pickLocalized(lang, project.solutionTh, project.solutionEn),
    },
    {
      title: t.projects.responsibilities,
      body: pickLocalized(
        lang,
        project.responsibilitiesTh,
        project.responsibilitiesEn,
      ),
    },
  ].filter((s) => s.body.length > 0);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
      <div className="space-y-4">
        <Link
          to={`/${lang}/projects`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t.projects.backToProjects}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
          <span className="px-2.5 py-1 rounded-full bg-bg-secondary">
            {pickLocalized(lang, project.category.nameTh, project.category.nameEn)}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-bg-secondary">
            {project.status}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
          {name}
        </h1>
        <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
          {shortDesc}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-accent text-white text-sm font-medium hover:opacity-95"
            >
              <span>{t.projects.liveWebsite}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-border-subtle text-sm font-medium hover:bg-bg-secondary"
            >
              <span>{t.projects.githubRepo}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {project.coverImage && (
        <div className="rounded-3xl overflow-hidden border border-border-subtle bg-bg-secondary">
          <img
            src={`${env.apiUrl}/media/file/${project.coverImage.storageKey}`}
            alt={name}
            className="w-full max-h-[540px] object-cover"
          />
        </div>
      )}

      {project.technologies.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{t.projects.techStack}</h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map(({ technology }) => (
              <span
                key={technology.id}
                className="px-3.5 py-1.5 rounded-full border border-border-subtle bg-bg-secondary text-xs font-medium"
              >
                {technology.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {sections.length > 0 && (
        <div className="space-y-8">
          {sections.map((sec) => (
            <section
              key={sec.title}
              className="rounded-2xl border border-border-subtle bg-bg-secondary/40 p-6 sm:p-8 space-y-2"
            >
              <h2 className="text-lg font-semibold">{sec.title}</h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed whitespace-pre-wrap">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      )}

      {project.features.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">{t.projects.keyFeatures}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.features.map((feat) => (
              <div
                key={feat.id}
                className="rounded-2xl border border-border-subtle bg-bg-primary p-5 space-y-1.5"
              >
                <h3 className="text-sm font-semibold">
                  {pickLocalized(lang, feat.titleTh, feat.titleEn)}
                </h3>
                {(feat.descriptionTh || feat.descriptionEn) && (
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {pickLocalized(lang, feat.descriptionTh, feat.descriptionEn)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {project.gallery.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">{t.projects.gallery}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.gallery.map((item) => (
              <figure
                key={item.id}
                className="rounded-2xl overflow-hidden border border-border-subtle bg-bg-secondary"
              >
                <img
                  src={`${env.apiUrl}/media/file/${item.media.storageKey}`}
                  alt={
                    pickLocalized(lang, item.captionTh, item.captionEn) || name
                  }
                  loading="lazy"
                  className="w-full aspect-video object-cover"
                />
              </figure>
            ))}
          </div>
        </section>
      )}

      {data.relatedProjects.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-border-subtle">
          <h2 className="text-xl font-semibold">{t.projects.relatedProjects}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.relatedProjects.map((rel) => (
              <ProjectCard key={rel.id} project={rel} lang={lang} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

