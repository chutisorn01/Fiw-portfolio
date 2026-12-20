import { useParams } from 'react-router-dom';
import { useSkillsQuery } from '@/entities/portfolio/api/portfolioApi';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import { normalizeLang, UI_TEXT } from '@/shared/lib/i18n';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/States';

export function SkillsPage() {
  const { lang: rawLang } = useParams<{ lang: string }>();
  const lang = normalizeLang(rawLang);
  const t = UI_TEXT[lang];

  useDocumentMeta(`${t.nav.skills} | Portfolio`, t.sections.skillsOverview);

  const { data, isLoading, isError, refetch } = useSkillsQuery();

  const grouped = (data ?? []).reduce<Record<string, typeof data>>(
    (acc, skill) => {
      const list = acc[skill.category] ?? [];
      list.push(skill);
      acc[skill.category] = list;
      return acc;
    },
    {},
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          {t.nav.skills}
        </h1>
        <p className="text-sm sm:text-base text-text-secondary">
          {t.sections.skillsOverview}
        </p>
      </div>

      {isLoading ? (
        <LoadingState label={t.common.loading} />
      ) : isError ? (
        <ErrorState
          message={t.common.error}
          retryLabel={t.common.retry}
          onRetry={() => void refetch()}
        />
      ) : Object.keys(grouped).length === 0 ? (
        <EmptyState title="-" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(grouped).map(([category, items]) => (
            <section
              key={category}
              className="rounded-2xl border border-border-subtle bg-bg-secondary/40 p-6 space-y-4"
            >
              <h2 className="text-base font-semibold">{category}</h2>
              <div className="space-y-3">
                {items?.map((skill) => (
                  <div key={skill.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span>{skill.name}</span>
                      {skill.proficiency !== null && (
                        <span className="text-text-secondary">
                          {skill.proficiency}%
                        </span>
                      )}
                    </div>
                    {skill.proficiency !== null && (
                      <div className="h-1.5 rounded-full bg-border-subtle overflow-hidden">
                        <div
                          className="h-full rounded-full bg-accent"
                          style={{ width: `${skill.proficiency}%` }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

