import { ExternalLink, Mail, MapPin } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useProfileQuery } from '@/entities/portfolio/api/portfolioApi';
import { env } from '@/shared/config/env';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import { normalizeLang, pickLocalized, UI_TEXT } from '@/shared/lib/i18n';
import { ErrorState, LoadingState } from '@/shared/ui/States';

export function AboutPage() {
  const { lang: rawLang } = useParams<{ lang: string }>();
  const lang = normalizeLang(rawLang);
  const t = UI_TEXT[lang];

  const { data: profile, isLoading, isError, refetch } = useProfileQuery();

  useDocumentMeta(
    `${t.nav.about} | Portfolio`,
    profile ? pickLocalized(lang, profile.bioTh, profile.bioEn) : undefined,
  );

  if (isLoading) return <LoadingState label={t.common.loading} />;
  if (isError || !profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <ErrorState
          message={t.common.error}
          retryLabel={t.common.retry}
          onRetry={() => void refetch()}
        />
      </div>
    );
  }

  const fullName = pickLocalized(lang, profile.fullNameTh, profile.fullNameEn);
  const title = pickLocalized(lang, profile.titleTh, profile.titleEn);
  const bio = pickLocalized(lang, profile.bioTh, profile.bioEn);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
        {profile.profileImage ? (
          <img
            src={`${env.apiUrl}/media/file/${profile.profileImage.storageKey}`}
            alt={fullName}
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl object-cover border border-border-subtle shrink-0"
          />
        ) : (
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl bg-bg-secondary border border-border-subtle flex items-center justify-center text-2xl font-semibold text-text-secondary shrink-0">
            {fullName.slice(0, 2).toUpperCase()}
          </div>
        )}

        <div className="space-y-3 text-center sm:text-left">
          <p className="text-xs uppercase tracking-widest text-accent font-medium">
            {title}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            {fullName}
          </h1>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-text-secondary pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              {profile.email}
            </span>
            {profile.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {profile.location}
              </span>
            )}
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-border-subtle bg-bg-secondary/50 p-6 sm:p-8 space-y-3">
        <h2 className="text-base font-semibold">{t.nav.about}</h2>
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed whitespace-pre-wrap">
          {bio}
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        {profile.githubUrl && (
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border-subtle text-xs font-medium hover:bg-bg-secondary"
          >
            <span>GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
        {profile.linkedinUrl && (
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border-subtle text-xs font-medium hover:bg-bg-secondary"
          >
            <span>LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
        {profile.facebookUrl && (
          <a
            href={profile.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border-subtle text-xs font-medium hover:bg-bg-secondary"
          >
            <span>Facebook</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
        {profile.resumeUrl && (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-white text-xs font-medium hover:opacity-95"
          >
            <span>Resume / CV</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

