import {useEffect} from 'react';
import {updateDocumentSeo, type SeoOverrides} from '../utils/seo';

/**
 * Reusable React hook that dynamically synchronizes document.title,
 * meta description, keywords, canonical link, OpenGraph/Twitter tags,
 * and Schema.org JSON-LD whenever the route, active section hash, or
 * custom SEO overrides change.
 */
export function useDocumentSeo(
  currentPath: string,
  sectionHash?: string,
  overrides?: SeoOverrides
) {
  useEffect(() => {
    updateDocumentSeo(currentPath, sectionHash, overrides);
  }, [currentPath, sectionHash, overrides]);
}
