import { useLocation, useNavigate } from 'react-router-dom';
import { Language } from '@/shared/lib/i18n';

export function LanguageSwitcher({ lang }: { lang: Language }) {
  const location = useLocation();
  const navigate = useNavigate();

  const switchTo = (nextLang: Language) => {
    if (nextLang === lang) return;
    try {
      localStorage.setItem('portfolio_lang', nextLang);
    } catch {
      // ignore storage errors
    }
    const stripped = location.pathname.replace(/^\/(th|en)(?=\/|$)/, '');
    navigate(`/${nextLang}${stripped}${location.search}`);
  };

  return (
    <div
      className="inline-flex items-center rounded-full border border-border-subtle bg-bg-secondary p-0.5 text-xs font-medium"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => switchTo('th')}
        className={`px-2.5 py-1 rounded-full transition ${
          lang === 'th'
            ? 'bg-bg-primary text-text-primary shadow-xs'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        TH
      </button>
      <button
        type="button"
        onClick={() => switchTo('en')}
        className={`px-2.5 py-1 rounded-full transition ${
          lang === 'en'
            ? 'bg-bg-primary text-text-primary shadow-xs'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        EN
      </button>
    </div>
  );
}

