import { useState } from 'react';
import { Search } from 'lucide-react';
import { useParams } from 'react-router-dom';
import {
  useCategoriesQuery,
  useProjectsQuery,
  useTechnologiesQuery,
} from '@/entities/portfolio/api/portfolioApi';
import { ProjectCard } from '@/entities/portfolio/ui/ProjectCard';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import { normalizeLang, pickLocalized, UI_TEXT } from '@/shared/lib/i18n';
import { CustomSelect } from '@/shared/ui/CustomSelect';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/States';

export function ProjectsPage() {
  const { lang: rawLang } = useParams<{ lang: string }>();
  const lang = normalizeLang(rawLang);
  const t = UI_TEXT[lang];

  useDocumentMeta(`${t.projects.title} | Portfolio`, t.projects.subtitle);

  const [search, setSearch] = useState('');
  const [categorySlug, setCategorySlug] = useState('');
  const [technologySlug, setTechnologySlug] = useState('');
  const [page, setPage] = useState(1);

  const categoriesQuery = useCategoriesQuery();
  const technologiesQuery = useTechnologiesQuery();
  const projectsQuery = useProjectsQuery({
    q: search || undefined,
    categorySlug: categorySlug || undefined,
    technologySlug: technologySlug || undefined,
    page,
    limit: 9,
  });

  const technologyOptions = [
    { value: '', label: t.projects.allTechnologies },
    ...(technologiesQuery.data ?? []).map((tech) => ({
      value: tech.slug,
      label: tech.name,
    })),
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          {t.projects.title}
        </h1>
        <p className="text-sm sm:text-base text-text-secondary">
          {t.projects.subtitle}
        </p>
      </div>

      <div className="space-y-4">
        {/* Search + Technology Custom Dropdown */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t.projects.searchPlaceholder}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full min-w-0 rounded-xl border border-border-subtle bg-bg-primary pl-10 pr-4 py-2.5 text-base sm:text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
            />
          </div>

          <CustomSelect
            value={technologySlug}
            onChange={(val) => {
              setTechnologySlug(val);
              setPage(1);
            }}
            options={technologyOptions}
            placeholder={t.projects.allTechnologies}
            className="sm:w-64"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setCategorySlug('');
              setPage(1);
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-medium border transition ${
              categorySlug === ''
                ? 'bg-accent text-white border-accent shadow-xs'
                : 'bg-bg-primary text-text-secondary border-border-subtle hover:text-text-primary hover:bg-bg-secondary'
            }`}
          >
            {t.projects.allCategories}
          </button>
          {categoriesQuery.data?.map((cat) => {
            const active = categorySlug === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategorySlug(cat.slug);
                  setPage(1);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition ${
                  active
                    ? 'bg-accent text-white border-accent shadow-xs'
                    : 'bg-bg-primary text-text-secondary border-border-subtle hover:text-text-primary hover:bg-bg-secondary'
                }`}
              >
                {pickLocalized(lang, cat.nameTh, cat.nameEn)}
              </button>
            );
          })}
        </div>
      </div>

      {projectsQuery.isLoading ? (
        <LoadingState label={t.common.loading} />
      ) : projectsQuery.isError ? (
        <ErrorState
          message={t.common.error}
          retryLabel={t.common.retry}
          onRetry={() => void projectsQuery.refetch()}
        />
      ) : !projectsQuery.data?.items.length ? (
        <EmptyState title={t.projects.noProjects} />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsQuery.data.items.map((project) => (
              <ProjectCard key={project.id} project={project} lang={lang} />
            ))}
          </div>

          {projectsQuery.data.meta.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-4 py-2 rounded-full border border-border-subtle text-xs font-medium disabled:opacity-40"
              >
                Prev
              </button>
              <span className="text-xs text-text-secondary px-3">
                {page} / {projectsQuery.data.meta.totalPages}
              </span>
              <button
                type="button"
                disabled={page >= projectsQuery.data.meta.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-4 py-2 rounded-full border border-border-subtle text-xs font-medium disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
