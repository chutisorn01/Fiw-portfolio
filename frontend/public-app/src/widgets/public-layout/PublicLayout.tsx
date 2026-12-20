import { useState } from 'react';
import { Link, Outlet, useLocation, useParams } from 'react-router-dom';
import { Lock, Menu, X } from 'lucide-react';
import { LanguageSwitcher } from '@/features/language-switch/LanguageSwitcher';
import { env } from '@/shared/config/env';
import { normalizeLang, UI_TEXT } from '@/shared/lib/i18n';

export function PublicLayout() {
  const { lang: rawLang } = useParams<{ lang: string }>();
  const lang = normalizeLang(rawLang);
  const t = UI_TEXT[lang];
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: `/${lang}`, label: t.nav.home, exact: true },
    { to: `/${lang}/about`, label: t.nav.about },
    { to: `/${lang}/projects`, label: t.nav.projects },
    { to: `/${lang}/skills`, label: t.nav.skills },
    { to: `/${lang}/experience`, label: t.nav.experience },
    { to: `/${lang}/resume`, label: 'Resume' },
    { to: `/${lang}/contact`, label: t.nav.contact },
  ];

  const isActive = (to: string, exact?: boolean) =>
    exact
      ? location.pathname === to || location.pathname === `${to}/`
      : location.pathname.startsWith(to);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/85 backdrop-blur-md print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to={`/${lang}`}
            className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-text-primary"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500" />
            <span>Portfolio</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm transition ${
                  isActive(item.to, item.exact)
                    ? 'text-accent font-medium'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher lang={lang} />
            <a
              href={env.adminUrl}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border-subtle bg-bg-secondary/70 text-xs font-medium text-text-primary hover:bg-bg-secondary hover:border-accent/40 transition"
            >
              <Lock className="w-3 h-3 text-accent" />
              <span>{lang === 'th' ? 'เข้าสู่ระบบ' : 'Login'}</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-xl border border-border-subtle hover:bg-bg-secondary"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-border-subtle bg-bg-primary px-4 py-3 space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm ${
                  isActive(item.to, item.exact)
                    ? 'bg-blue-50 font-medium text-accent'
                    : 'text-text-secondary'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={env.adminUrl}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-accent hover:bg-blue-50"
            >
              <Lock className="w-4 h-4" />
              <span>{lang === 'th' ? 'เข้าสู่ระบบผู้ดูแล' : 'Admin Login'}</span>
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border-subtle bg-bg-secondary/60 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-secondary">
          <p>
            © {new Date().getFullYear()} Personal Developer Portfolio.
            Transforming Ideas Into Digital Solutions.
          </p>
          <div className="flex items-center gap-4">
            <Link to={`/${lang}/projects`} className="hover:text-text-primary">
              {t.nav.projects}
            </Link>
            <Link to={`/${lang}/contact`} className="hover:text-text-primary">
              {t.nav.contact}
            </Link>
            <a
              href={env.adminUrl}
              className="inline-flex items-center gap-1 text-accent hover:underline"
            >
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
