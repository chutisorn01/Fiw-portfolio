import { useParams } from 'react-router-dom';
import {
  useEducationQuery,
  useExperiencesQuery,
} from '@/entities/portfolio/api/portfolioApi';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import { normalizeLang, pickLocalized, UI_TEXT } from '@/shared/lib/i18n';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/States';

export function ExperiencePage() {
  const { lang: rawLang } = useParams<{ lang: string }>();
  const lang = normalizeLang(rawLang);
  const t = UI_TEXT[lang];

  useDocumentMeta(
    `${t.nav.experience} | Portfolio`,
    t.sections.experienceOverview,
  );

  const expQuery = useExperiencesQuery();
  const eduQuery = useEducationQuery();

  if (expQuery.isLoading || eduQuery.isLoading) {
    return <LoadingState label={t.common.loading} />;
  }

  if (expQuery.isError) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <ErrorState
          message={t.common.error}
          retryLabel={t.common.retry}
          onRetry={() => void expQuery.refetch()}
        />
      </div>
    );
  }

  const experiences = expQuery.data ?? [];
  const education = eduQuery.data ?? [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          {t.nav.experience}
        </h1>
      </div>

      {experiences.length === 0 ? (
        <EmptyState title="-" />
      ) : (
        <div className="space-y-4">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl border border-border-subtle bg-bg-secondary/40 p-6 space-y-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h2 className="text-base font-semibold">
                  {pickLocalized(lang, exp.positionTh, exp.positionEn)}
                </h2>
                <span className="text-xs text-text-secondary">
                  {exp.startDate.slice(0, 7)} –{' '}
                  {exp.isCurrent
                    ? t.common.present
                    : exp.endDate?.slice(0, 7) ?? '-'}
                </span>
              </div>
              <p className="text-xs font-medium text-accent">
                {exp.organization}
              </p>
              {(exp.descriptionTh || exp.descriptionEn) && (
                <p className="text-sm text-text-secondary leading-relaxed pt-1 whitespace-pre-wrap">
                  {pickLocalized(lang, exp.descriptionTh, exp.descriptionEn)}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {education.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-2xl font-semibold tracking-tight">
            {lang === 'th' ? 'การศึกษา' : 'Education'}
          </h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-border-subtle bg-bg-primary p-6 space-y-1.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h3 className="text-base font-semibold">
                    {pickLocalized(lang, edu.degreeTh, edu.degreeEn)} —{' '}
                    {edu.fieldOfStudy}
                  </h3>
                  <span className="text-xs text-text-secondary">
                    {edu.startDate.slice(0, 7)} –{' '}
                    {edu.endDate ? edu.endDate.slice(0, 7) : t.common.present}
                  </span>
                </div>
                <p className="text-xs text-text-secondary">{edu.institution}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

