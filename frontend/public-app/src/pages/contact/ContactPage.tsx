import { FormEvent, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { CheckCircle2, Mail } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useProfileQuery } from '@/entities/portfolio/api/portfolioApi';
import { apiClient } from '@/shared/api/axios';
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta';
import { normalizeLang, UI_TEXT } from '@/shared/lib/i18n';

export function ContactPage() {
  const { lang: rawLang } = useParams<{ lang: string }>();
  const lang = normalizeLang(rawLang);
  const t = UI_TEXT[lang];

  useDocumentMeta(`${t.contact.title} | Portfolio`, t.contact.subtitle);

  const profileQuery = useProfileQuery();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: async () => {
      await apiClient.post('/messages', form);
    },
    onSuccess: () => {
      setSent(true);
      setErrorMsg(null);
      setForm({ name: '', email: '', subject: '', message: '' });
    },
    onError: (err) => {
      setErrorMsg(err instanceof Error ? err.message : t.common.error);
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(false);
    setErrorMsg(null);
    mutation.mutate();
  };

  const inputClass =
    'w-full min-w-0 rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-base sm:text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          {t.contact.title}
        </h1>
        <p className="text-sm sm:text-base text-text-secondary">
          {t.contact.subtitle}
        </p>
      </div>

      {profileQuery.data && (
        <div className="flex flex-wrap items-center gap-4 text-xs text-text-secondary">
          <span className="inline-flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" />
            {profileQuery.data.email}
          </span>
          {profileQuery.data.githubUrl && (
            <a
              href={profileQuery.data.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-text-primary underline"
            >
              GitHub
            </a>
          )}
          {profileQuery.data.linkedinUrl && (
            <a
              href={profileQuery.data.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-text-primary underline"
            >
              LinkedIn
            </a>
          )}
        </div>
      )}

      {sent && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{t.contact.success}</span>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border-subtle bg-bg-secondary/40 p-6 sm:p-8 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              {t.contact.name} *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              {t.contact.email} *
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">
            {t.contact.subject} *
          </label>
          <input
            type="text"
            required
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5">
            {t.contact.message} *
          </label>
          <textarea
            rows={5}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-accent text-white text-sm font-medium hover:opacity-95 disabled:opacity-60 transition"
          >
            {mutation.isPending ? t.contact.submitting : t.contact.submit}
          </button>
        </div>
      </form>
    </div>
  );
}

