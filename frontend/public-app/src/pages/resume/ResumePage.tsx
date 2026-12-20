import { ExternalLink, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { useParams } from 'react-router-dom';
import {
  useEducationQuery,
  useExperiencesQuery,
  useProfileQuery,
  useProjectsQuery,
  useSkillsQuery,
} from '@/entities/portfolio/api/portfolioApi';
import { env } from '@/shared/config/env';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import { normalizeLang, pickLocalized, UI_TEXT } from '@/shared/lib/i18n';
import { ErrorState, LoadingState } from '@/shared/ui/States';

export function ResumePage() {
  const { lang: rawLang } = useParams<{ lang: string }>();
  const lang = normalizeLang(rawLang);
  const t = UI_TEXT[lang];

  const profileQuery = useProfileQuery();
  const skillsQuery = useSkillsQuery();
  const expQuery = useExperiencesQuery();
  const eduQuery = useEducationQuery();
  const projectsQuery = useProjectsQuery({ limit: 6 });

  const profile = profileQuery.data;
  const fullName = profile
    ? pickLocalized(lang, profile.fullNameTh, profile.fullNameEn)
    : 'Resume';

  useDocumentMeta(
    `${fullName} — Resume | Portfolio`,
    profile ? pickLocalized(lang, profile.bioTh, profile.bioEn) : undefined,
  );

  if (
    profileQuery.isLoading ||
    skillsQuery.isLoading ||
    expQuery.isLoading ||
    eduQuery.isLoading
  ) {
    return <LoadingState label={t.common.loading} />;
  }

  if (profileQuery.isError || !profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <ErrorState
          message={t.common.error}
          retryLabel={t.common.retry}
          onRetry={() => void profileQuery.refetch()}
        />
      </div>
    );
  }

  const skillsByCategory = (skillsQuery.data ?? []).reduce<
    Record<string, string[]>
  >((acc, skill) => {
    const list = acc[skill.category] ?? [];
    list.push(skill.name);
    acc[skill.category] = list;
    return acc;
  }, {});

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-6">
      {/* Action Bar (hidden when printing) */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <h1 className="text-xl font-semibold tracking-tight">
          {lang === 'th' ? 'เรซูเม่ (Resume / CV)' : 'Resume / CV'}
        </h1>
        <div className="flex items-center gap-2">
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border-subtle text-xs font-medium hover:bg-bg-secondary"
            >
              <span>{lang === 'th' ? 'เปิดไฟล์ Resume' : 'External CV'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-white text-xs font-medium hover:opacity-95"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{lang === 'th' ? 'พิมพ์ / บันทึกเป็น PDF' : 'Print / Save PDF'}</span>
          </button>
        </div>
      </div>

      {/* Printable Resume Sheet */}
      <div className="rounded-3xl border border-border-subtle bg-bg-primary p-6 sm:p-10 space-y-8 shadow-xs print:border-0 print:shadow-none print:p-0">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center gap-6 pb-6 border-b border-border-subtle">
          {profile.profileImage && (
            <img
              src={`${env.apiUrl}/media/file/${profile.profileImage.storageKey}`}
              alt={fullName}
              className="w-24 h-24 rounded-2xl object-cover border border-border-subtle shrink-0"
            />
          )}
          <div className="space-y-1.5 flex-1">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {fullName}
            </h2>
            <p className="text-sm font-medium text-accent">
              {pickLocalized(lang, profile.titleTh, profile.titleEn)}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-secondary pt-1">
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" />
                {profile.email}
              </span>
              {profile.phone && (
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  {profile.phone}
                </span>
              )}
              {profile.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {profile.location}
                </span>
              )}
            </div>
          </div>
        </header>

        {/* Summary */}
        <section className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
            {lang === 'th' ? 'ข้อมูลสรุป' : 'Professional Summary'}
          </h3>
          <p className="text-sm text-text-primary leading-relaxed whitespace-pre-wrap">
            {pickLocalized(lang, profile.bioTh, profile.bioEn)}
          </p>
        </section>

        {/* Skills */}
        {Object.keys(skillsByCategory).length > 0 && (
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
              {t.nav.skills}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(skillsByCategory).map(([category, items]) => (
                <div key={category} className="space-y-1">
                  <p className="text-xs font-semibold text-text-primary">
                    {category}
                  </p>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {items.join(' • ')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {(expQuery.data?.length ?? 0) > 0 && (
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
              {t.nav.experience}
            </h3>
            <div className="space-y-4">
              {expQuery.data?.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5">
                    <p className="text-sm font-semibold">
                      {pickLocalized(lang, exp.positionTh, exp.positionEn)}
                    </p>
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
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {pickLocalized(lang, exp.descriptionTh, exp.descriptionEn)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {(eduQuery.data?.length ?? 0) > 0 && (
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
              {lang === 'th' ? 'การศึกษา' : 'Education'}
            </h3>
            <div className="space-y-3">
              {eduQuery.data?.map((edu) => (
                <div key={edu.id} className="space-y-0.5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5">
                    <p className="text-sm font-semibold">
                      {pickLocalized(lang, edu.degreeTh, edu.degreeEn)} —{' '}
                      {edu.fieldOfStudy}
                    </p>
                    <span className="text-xs text-text-secondary">
                      {edu.startDate.slice(0, 7)} –{' '}
                      {edu.endDate ? edu.endDate.slice(0, 7) : t.common.present}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Selected Projects */}
        {(projectsQuery.data?.items.length ?? 0) > 0 && (
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
              {lang === 'th' ? 'ผลงานที่เผยแพร่' : 'Selected Projects'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {projectsQuery.data?.items.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-border-subtle p-3 space-y-1"
                >
                  <p className="text-xs font-semibold">
                    {pickLocalized(lang, proj.nameTh, proj.nameEn)}
                  </p>
                  <p className="text-[11px] text-text-secondary line-clamp-2">
                    {pickLocalized(
                      lang,
                      proj.shortDescriptionTh,
                      proj.shortDescriptionEn,
                    )}
                  </p>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] text-accent hover:underline break-all"
                    >
                      {proj.liveUrl}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

