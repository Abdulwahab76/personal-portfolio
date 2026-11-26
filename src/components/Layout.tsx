import type {ReactNode} from 'react';
import {SITE_INFO} from '../data/data';

export type ThemeMode = 'light' | 'dark';

export type RoutePath =
  | '/'
  | '/projects'
  | '/about'
  | '/blog'
  | `/blog/${string}`
  | `/projects/${string}`
  | '/contact';

interface LayoutProps {
  currentPath: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
  children: ReactNode;
}

const NAV_ITEMS: Array<{label: string; path: RoutePath; matchPrefix?: string}> = [
  {label: 'Home', path: '/'},
  {label: 'Projects', path: '/projects'},
  {label: 'About', path: '/about'},
  {label: 'Blog', path: '/blog', matchPrefix: '/blog'},
  {label: 'Contact', path: '/contact'},
];

export function Layout({
  currentPath,
  theme,
  onToggleTheme,
  onNavigate,
  children,
}: LayoutProps) {
  const isHome = currentPath === '/';

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.matchPrefix) {
      return currentPath === item.path || currentPath.startsWith(`${item.matchPrefix}/`);
    }
    return currentPath === item.path;
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-canvas text-ink transition-colors duration-state-change">
      {/* Top Navigation (3-Zone Contract: Brand Nav Links Theme Switch) */}
      <header className="border-b border-border bg-canvas">
        <div className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md md:gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="font-headline text-headline-md text-ink transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
          >
            <span className="relative inline-block">{SITE_INFO.name}<span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary opacity-50"></span></span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-xl"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`font-label text-label-md transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm ${
                    active ? 'text-primary' : 'text-ink-muted'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded border border-border bg-card text-ink font-label text-label-md transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-border bg-canvas">
        <div className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-ink-muted">
            {SITE_INFO.footerNote}
          </p>
          {isHome ? (
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className="font-label text-label-md text-ink-muted transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
            >
              Back to top
            </a>
          ) : (
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-label text-label-md text-ink-muted transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
            >
              Back to Home
            </a>
          )}
        </div>
      </footer>
    </div>
  );
}
