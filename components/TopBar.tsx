import React from 'react';
import { setLanguage, useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';
import { LANGUAGES } from '../i18n';
import JynLogo from './JynLogo';

const button =
  'grid place-items-center min-w-11 min-h-11 rounded-full text-sm font-semibold cursor-pointer transition-colors hover:bg-slate-800 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-400';

const TopBar: React.FC = () => {
  const { language, text } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const themeLabel = theme === 'dark' ? text.toLight : text.toDark;

  return (
    <div className="w-full flex items-center gap-1">
      <div className="mr-auto">
        <JynLogo />
      </div>
      <div className="flex" role="group" aria-label={text.language}>
        {LANGUAGES.map((code) => (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={code === language}
            onClick={() => setLanguage(code)}
            className={`${button} ${code === language ? 'text-indigo-300' : 'text-slate-400'}`}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>
      <button
        type="button"
        aria-label={themeLabel}
        title={themeLabel}
        onClick={(event) => toggleTheme(event.currentTarget)}
        className={`${button} text-slate-300`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          {theme === 'dark' ? (
            <>
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          ) : (
            <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
          )}
        </svg>
      </button>
    </div>
  );
};

export default TopBar;
