/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useState} from 'react';
import {Layout, type ThemeMode} from './components/Layout';
import {useDocumentSeo} from './hooks/useDocumentSeo';
import {AboutPage} from './pages/AboutPage';
import {BlogPage} from './pages/BlogPage';
import {BlogPostPage} from './pages/BlogPostPage';
import {ProjectPage} from './pages/ProjectPage';
import {ProjectsPage} from './pages/ProjectsPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';

function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [sectionHash, setSectionHash] = useState<string>(() => window.location.hash);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      setSectionHash(window.location.hash);
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  useDocumentSeo(currentPath, sectionHash);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const navigate = useCallback(
    (targetPath: string) => {
      const next = normalizePath(targetPath);
      if (next !== currentPath || window.location.hash) {
        window.history.pushState({}, '', next);
        setCurrentPath(next);
        setSectionHash('');
      }
      window.scrollTo({top: 0, behavior: 'auto'});
    },
    [currentPath]
  );

  const handleSectionChange = useCallback((hash: string) => {
    const formatted = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
    window.history.replaceState({}, '', `${window.location.pathname}${formatted}`);
    setSectionHash(formatted);
  }, []);

  const renderPage = () => {
    if (currentPath === '/projects') {
      return <ProjectsPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/projects/')) {
      const slug = currentPath.slice('/projects/'.length);
      return <ProjectPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/blog') {
      return <BlogPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.slice('/blog/'.length);
      return <BlogPostPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    return (
      <HomePage onNavigate={navigate} onSectionChange={handleSectionChange} />
    );
  };

  return (
    <>
      <Layout
        currentPath={currentPath}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
      >
        {renderPage()}
      </Layout>
    </>
  );
}
