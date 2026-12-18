import Icon from './Icon.jsx';
import { NAV_ITEMS } from '../data.js';
import resumePdf from '../assets/A_Andalpriyadharshini_Resume.pdf';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary';

export default function Header({ isDark, onToggleTheme, activeNav, onNavigate }) {

  return (
    <header className="sticky top-0 z-30 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface">
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <nav
          aria-label="Primary sections"
          className="order-1 sm:order-none flex min-w-0 w-full sm:w-auto max-w-full flex-nowrap items-center gap-1 overflow-x-auto p-1 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeNav === item.id;
            if (item.id === 'resume') {
              return (
                <a
                  key={item.id}
                  href={resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 px-2.5 sm:px-3 py-1.5 rounded-sm font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  {item.label}
                </a>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`shrink-0 px-2.5 sm:px-3 py-1.5 rounded-sm font-mono text-mono-md transition-colors duration-state-change ease-state-change ${
                  active
                    ? 'bg-amber-100 dark:bg-[#292522] text-amber-800 dark:text-amber-300'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden lg:inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-600/30 dark:border-amber-400/30 bg-amber-100/70 dark:bg-[#242629] text-amber-800 dark:text-amber-300 font-mono text-mono-sm">
            <span className="w-2 h-2 rounded-full bg-amber-600 dark:bg-amber-400" aria-hidden="true" />
            Open to SWE / AI Roles · Graduating 2027
          </span>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle light or dark mode"
            className={`inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant ${focusRing}`}
          >
            <Icon name={isDark ? 'light_mode' : 'dark_mode'} />
          </button>
        </div>
      </div>
    </header>
  );
}
