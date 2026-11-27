import React, { useEffect, useRef, useState } from 'react';
import {SITE_INFO} from '../data/data';
import type { ReactNode } from "react";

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
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const mobileNavButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavCloseRef = useRef<HTMLButtonElement>(null);
  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.matchPrefix) {
      return currentPath === item.path || currentPath.startsWith(`${item.matchPrefix}/`);
    }
    return currentPath === item.path;
  };

  useEffect(() => {
    if (!mobileNavOpen) return;

    mobileNavCloseRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileNavOpen(false);
        mobileNavButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileNavOpen]);

  const closeMobileNav = () => {
    setMobileNavOpen(false);
    mobileNavButtonRef.current?.focus();
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-canvas text-ink transition-colors duration-state-change">
      {/* Top Navigation (3-Zone Contract: Brand Nav Links Theme Switch) */}
      <header className="border-b border-border bg-canvas">
        <div className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-gutter-md md:py-gutter-lg flex items-center justify-between gap-gutter-md md:gap-8">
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
            className="hidden md:flex flex-wrap items-center gap-gutter-md md:gap-gutter-xl"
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
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded border border-border bg-card text-ink font-label text-label-md transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <button
            ref={mobileNavButtonRef}
            type="button"
            aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileNavOpen((open) => !open)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded border border-border bg-card text-ink transition-colors duration-state-change hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="sr-only">{mobileNavOpen ? 'Close menu' : 'Open menu'}</span>
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 ease-in-out motion-reduce:transition-none ${mobileNavOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`absolute left-0 top-[7px] h-0.5 w-5 rounded bg-current transition-opacity duration-200 motion-reduce:transition-none ${mobileNavOpen ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 top-[14px] h-0.5 w-5 rounded bg-current transition-transform duration-300 ease-in-out motion-reduce:transition-none ${mobileNavOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>

        <button
          type="button"
          tabIndex={mobileNavOpen ? 0 : -1}
          aria-label="Close navigation menu"
          onClick={closeMobileNav}
          className={`md:hidden fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
            mobileNavOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        />
        <aside
          id="mobile-navigation"
          role="dialog"
          aria-label="Mobile navigation"
          aria-modal={mobileNavOpen}
          aria-hidden={!mobileNavOpen}
          className={`md:hidden fixed inset-y-0 right-0 z-50 flex w-[min(85vw,22rem)] flex-col border-l border-border bg-canvas shadow-xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            mobileNavOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-border px-gutter-lg py-gutter-md">
            <span className="font-headline text-headline-md text-ink">{SITE_INFO.name}</span>
            <button
              ref={mobileNavCloseRef}
              type="button"
              tabIndex={mobileNavOpen ? 0 : -1}
              aria-label="Close navigation menu"
              onClick={closeMobileNav}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-border bg-card text-ink transition-colors duration-state-change hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">close</span>
            </button>
          </div>
          <nav aria-label="Primary navigation" className="flex flex-col gap-1 px-gutter-lg py-gutter-lg">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  tabIndex={mobileNavOpen ? 0 : -1}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    closeMobileNav();
                    onNavigate(item.path);
                  }}
                  className={`rounded px-3 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-muted hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    active ? 'bg-muted text-primary' : 'text-ink-muted'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-auto border-t border-border p-gutter-lg">
            <button
              type="button"
              tabIndex={mobileNavOpen ? 0 : -1}
              onClick={onToggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex w-full items-center gap-2 rounded border border-border bg-card px-3 py-3 text-left font-label text-label-md text-ink transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
              <span>{theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}</span>
            </button>
          </div>
        </aside>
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
