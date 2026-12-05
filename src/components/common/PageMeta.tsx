import { useEffect } from 'react';
import { siteConfig } from '@/lib/site';

export interface PageMetaProps {
  title: string;
  description?: string;
}

/**
 * Updates document title and meta description for the active route.
 */
export function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    document.title = title.includes(siteConfig.name)
      ? title
      : `${title} | ${siteConfig.name}`;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', description ?? siteConfig.description);
    }
  }, [title, description]);

  return null;
}
