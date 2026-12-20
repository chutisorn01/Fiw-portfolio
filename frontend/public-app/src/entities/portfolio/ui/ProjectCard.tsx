import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { env } from '@/shared/config/env';
import { Language, pickLocalized, UI_TEXT } from '@/shared/lib/i18n';
import { Project } from '@/shared/types/models';

const CATEGORY_GRADIENTS: Record<string, string> = {
  agriculture: 'from-emerald-500/15 via-teal-500/10 to-cyan-500/15 text-emerald-700',
  saas: 'from-blue-500/15 via-indigo-500/10 to-violet-500/15 text-blue-700',
  pos: 'from-amber-500/15 via-orange-500/10 to-rose-500/15 text-amber-700',
  'business-website': 'from-sky-500/15 via-blue-500/10 to-indigo-500/15 text-sky-700',
  education: 'from-violet-500/15 via-purple-500/10 to-fuchsia-500/15 text-violet-700',
};

const CATEGORY_BADGES: Record<string, string> = {
  agriculture: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
  saas: 'bg-blue-50 text-blue-700 border-blue-200/60',
  pos: 'bg-amber-50 text-amber-700 border-amber-200/60',
  'business-website': 'bg-sky-50 text-sky-700 border-sky-200/60',
  education: 'bg-violet-50 text-violet-700 border-violet-200/60',
};

export function ProjectCard({
  project,
  lang,
}: {
  project: Project;
  lang: Language;
}) {
  const t = UI_TEXT[lang];
  const name = pickLocalized(lang, project.nameTh, project.nameEn);
  const desc = pickLocalized(
    lang,
    project.shortDescriptionTh,
    project.shortDescriptionEn,
  );
  const categoryName = pickLocalized(
    lang,
    project.category?.nameTh,
    project.category?.nameEn,
  );
  const catSlug = project.category?.slug ?? '';
  const gradientClass =
    CATEGORY_GRADIENTS[catSlug] ??
    'from-slate-500/10 via-blue-500/10 to-indigo-500/10 text-text-primary';
  const badgeClass =
    CATEGORY_BADGES[catSlug] ??
    'bg-bg-secondary text-text-secondary border-border-subtle';

  return (
    <article className="group rounded-2xl border border-border-subtle bg-bg-primary overflow-hidden flex flex-col transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:border-accent/30">
      <Link
        to={`/${lang}/projects/${project.slug}`}
        className="aspect-16/10 bg-bg-secondary overflow-hidden block"
      >
        {project.coverImage ? (
          <img
            src={`${env.apiUrl}/media/file/${project.coverImage.storageKey}`}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${gradientClass} flex flex-col items-center justify-center p-6 text-center`}
          >
            <span className="text-lg font-semibold tracking-tight">{name}</span>
            <span className="text-[11px] opacity-75 mt-1">{categoryName}</span>
          </div>
        )}
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span
              className={`px-2.5 py-0.5 rounded-full border text-[11px] font-medium ${badgeClass}`}
            >
              {categoryName}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-medium">
              {project.status}
            </span>
          </div>
          <Link to={`/${lang}/projects/${project.slug}`}>
            <h3 className="text-lg font-semibold tracking-tight text-text-primary group-hover:text-accent transition">
              {name}
            </h3>
          </Link>
          <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
            {desc}
          </p>
        </div>

        <div className="space-y-3">
          {project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 4).map(({ technology }) => (
                <span
                  key={technology.id}
                  className="px-2.5 py-0.5 rounded-full bg-bg-secondary text-[11px] font-medium text-text-secondary"
                >
                  {technology.name}
                </span>
              ))}
            </div>
          )}

          <Link
            to={`/${lang}/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
          >
            <span>{t.projects.viewDetails}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
